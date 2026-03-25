"""
Connect Memory with LLM
-----------------------
Reads conversation memory from SQLite,
retrieves knowledge from FAISS,
and generates a STRICTLY context-grounded response.

DESIGN GUARANTEE:
- Memory is ALWAYS used
- RAG documents are ALWAYS used
- Answers are STRICTLY grounded in retrieved context
"""

from dotenv import load_dotenv, find_dotenv
load_dotenv(find_dotenv(), override=True)

import os
import json
import logging
from typing import Dict, Any
from pathlib import Path

from sqlalchemy.orm import Session

# LLM
from langchain_groq import ChatGroq

# RAG
from langchain_community.vectorstores import FAISS
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_core.prompts import PromptTemplate
from langchain.chains import RetrievalQA

# DB models
from app.db.models import ChatHistory, MedicalMemory

# --------------------------------------------------
# LOGGING
# --------------------------------------------------

logger = logging.getLogger("medibot-memory-reader")

# --------------------------------------------------
# ENV
# --------------------------------------------------

GROQ_API_KEY = os.getenv("GROQ_API_KEY")
MODEL_NAME = "llama-3.3-70b-versatile"

if not GROQ_API_KEY:
    raise RuntimeError("GROQ_API_KEY is not set")

# --------------------------------------------------
# LOAD LLM
# --------------------------------------------------

def load_llm():
    return ChatGroq(
        model=MODEL_NAME,
        temperature=0.2,  # 🔒 lower = less creativity
        groq_api_key=GROQ_API_KEY
    )

# --------------------------------------------------
# LOAD FAISS VECTOR STORE
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parents[3]
DB_FAISS_PATH = BASE_DIR / "vectorstore" / "db_faiss"

embedding_model = HuggingFaceEmbeddings(
    model_name="sentence-transformers/all-MiniLM-L6-v2"
)

vector_db = FAISS.load_local(
    str(DB_FAISS_PATH),
    embedding_model,
    allow_dangerous_deserialization=True
)

# --------------------------------------------------
# 🔒 STRICT CONTEXT-ONLY PROMPT (KEY FIX)
# --------------------------------------------------

PROMPT_TEMPLATE = """
You are Medibot, a medical information system.

You MUST answer using ONLY the information explicitly stated
in the medical context provided below.

DO NOT:
- Add causes, risks, treatments, or explanations unless present in context
- Use general medical knowledge
- Infer or expand beyond the context

If the answer is not explicitly present in the context, say exactly:
"I do not know based on the provided medical documents."

Context:
{context}

Question:
{question}

Answer (strictly from context):
"""

prompt = PromptTemplate(
    template=PROMPT_TEMPLATE,
    input_variables=["context", "question"]
)

# --------------------------------------------------
# MEMORY READERS
# --------------------------------------------------

def fetch_chat_history(db: Session, session_id: str, limit: int = 6) -> str:
    rows = (
        db.query(ChatHistory)
        .filter(ChatHistory.session_id == session_id)
        .order_by(ChatHistory.created_at.desc())
        .limit(limit)
        .all()
    )
    rows.reverse()
    return "\n".join(f"{r.role.upper()}: {r.message}" for r in rows)


def fetch_medical_memory(db: Session, session_id: str) -> Dict[str, Any]:
    record = (
        db.query(MedicalMemory)
        .filter(MedicalMemory.session_id == session_id)
        .first()
    )

    if not record:
        return {}

    return {
        "symptoms": json.loads(record.symptoms or "[]"),
        "conditions": json.loads(record.conditions or "[]"),
        "risk_flags": json.loads(record.risk_flags or "{}")
    }

# --------------------------------------------------
# MAIN ENTRY FUNCTION
# --------------------------------------------------

def medibot_answer(
    *,
    db: Session,
    session_id: str,
    question: str
) -> Dict[str, Any]:

    logger.info("Medibot query received", extra={"session_id": session_id})

    # ---------------------------
    # 1. LOAD MEMORY
    # ---------------------------

    memory_block = ""

    chat_history = fetch_chat_history(db, session_id)
    if chat_history:
        memory_block += f"Previous conversation:\n{chat_history}\n\n"

    medical_memory = fetch_medical_memory(db, session_id)
    if medical_memory:
        memory_block += (
            "Structured medical context:\n"
            f"{json.dumps(medical_memory, indent=2)}\n\n"
        )

    final_question = question
    if memory_block.strip():
        final_question = f"{memory_block}User question:\n{question}"

    # ---------------------------
    # 2. RAG + LLM
    # ---------------------------
    # 🔍 FAISS retrieval proof (LOGGING ONLY)
    retrieved_docs = vector_db.similarity_search(final_question, k=3)

    logger.info(
        "FAISS retrieved documents",
        extra={
            "sources": [
                doc.metadata.get("source") for doc in retrieved_docs
            ]
        }
    )

    qa_chain = RetrievalQA.from_chain_type(
        llm=load_llm(),
        chain_type="stuff",
        retriever=vector_db.as_retriever(search_kwargs={"k": 3}),
        return_source_documents=True,
        chain_type_kwargs={"prompt": prompt}
    )

    result = qa_chain.invoke({"query": final_question})

    # ---------------------------
    # 3. STRICT SOURCE FILTERING
    # ---------------------------

    answer_text = result["result"].strip().lower()

    sources = []

    if not answer_text.startswith("i do not know"):
        sources = [
            {"source": doc.metadata.get("source")}
            for doc in result.get("source_documents", [])
            if doc.metadata.get("source")
        ]

    return {
        "answer": result["result"],
        "sources": sources,
        "model": MODEL_NAME,
        "disclaimer": (
            "This is an AI-assisted medical information system. "
            "It is not a substitute for professional medical advice."
        )
    }


# """
# Connect Memory with LLM
# -----------------------
# Reads conversation memory from SQLite,
# retrieves knowledge from FAISS,
# and generates a context-aware response.

# DESIGN GUARANTEE:
# - Memory is ALWAYS used
# - RAG documents are ALWAYS used
# - Frontend CANNOT disable these
# """

# from dotenv import load_dotenv, find_dotenv
# load_dotenv(find_dotenv(), override=True)

# import os
# import json
# import logging
# from typing import Dict, Any
# from pathlib import Path

# from sqlalchemy.orm import Session

# # ✅ GROQ LLM (chat-native, production safe)
# from langchain_groq import ChatGroq

# # RAG
# from langchain_community.vectorstores import FAISS
# from langchain_huggingface import HuggingFaceEmbeddings
# from langchain_core.prompts import PromptTemplate
# from langchain.chains import RetrievalQA

# # ✅ DB models (app/ structure)
# from app.db.models import ChatHistory, MedicalMemory

# # --------------------------------------------------
# # LOGGING
# # --------------------------------------------------

# logger = logging.getLogger("medibot-memory-reader")

# # --------------------------------------------------
# # ENV
# # --------------------------------------------------

# GROQ_API_KEY = os.getenv("GROQ_API_KEY")
# MODEL_NAME = "llama-3.3-70b-versatile"

# if not GROQ_API_KEY:
#     raise RuntimeError("GROQ_API_KEY is not set")

# # --------------------------------------------------
# # LOAD LLM
# # --------------------------------------------------

# def load_llm():
#     return ChatGroq(
#         model=MODEL_NAME,
#         temperature=0.3,
#         groq_api_key=GROQ_API_KEY
#     )

# # --------------------------------------------------
# # LOAD FAISS VECTOR STORE (ABSOLUTE PATH)
# # --------------------------------------------------

# BASE_DIR = Path(__file__).resolve().parents[3]
# DB_FAISS_PATH = BASE_DIR / "vectorstore" / "db_faiss"

# embedding_model = HuggingFaceEmbeddings(
#     model_name="sentence-transformers/all-MiniLM-L6-v2"
# )

# vector_db = FAISS.load_local(
#     str(DB_FAISS_PATH),
#     embedding_model,
#     allow_dangerous_deserialization=True
# )

# # --------------------------------------------------
# # PROMPT TEMPLATE
# # --------------------------------------------------

# PROMPT_TEMPLATE = """
# You are Medibot, an AI-assisted medical information system.

# Relevant medical knowledge:
# {context}

# User question:
# {question}

# Rules:
# - Be factual, concise, and safe
# - If unsure, say you do not know
# - No hallucinations
# - No diagnosis or prescriptions

# Answer:
# """

# prompt = PromptTemplate(
#     template=PROMPT_TEMPLATE,
#     input_variables=["context", "question"]
# )

# # --------------------------------------------------
# # MEMORY READERS
# # --------------------------------------------------

# def fetch_chat_history(db: Session, session_id: str, limit: int = 6) -> str:
#     rows = (
#         db.query(ChatHistory)
#         .filter(ChatHistory.session_id == session_id)
#         .order_by(ChatHistory.created_at.desc())
#         .limit(limit)
#         .all()
#     )
#     rows.reverse()
#     return "\n".join(f"{r.role.upper()}: {r.message}" for r in rows)


# def fetch_medical_memory(db: Session, session_id: str) -> Dict[str, Any]:
#     record = (
#         db.query(MedicalMemory)
#         .filter(MedicalMemory.session_id == session_id)
#         .first()
#     )

#     if not record:
#         return {}

#     return {
#         "symptoms": json.loads(record.symptoms or "[]"),
#         "conditions": json.loads(record.conditions or "[]"),
#         "risk_flags": json.loads(record.risk_flags or "{}")
#     }

# # --------------------------------------------------
# # MAIN ENTRY FUNCTION
# # --------------------------------------------------

# def medibot_answer(
#     *,
#     db: Session,
#     session_id: str,
#     question: str
# ) -> Dict[str, Any]:
#     """
#     Generate Medibot response using:
#     - Persistent memory
#     - FAISS medical RAG
#     """

#     logger.info("Medibot query received", extra={"session_id": session_id})

#     # ---------------------------
#     # 1. LOAD MEMORY
#     # ---------------------------

#     memory_block = ""

#     chat_history = fetch_chat_history(db, session_id)
#     if chat_history:
#         memory_block += f"Previous conversation:\n{chat_history}\n\n"

#     medical_memory = fetch_medical_memory(db, session_id)
#     if medical_memory:
#         memory_block += (
#             "Structured medical context:\n"
#             f"{json.dumps(medical_memory, indent=2)}\n\n"
#         )

#     # 🔑 MEMORY MERGED INTO QUESTION
#     final_question = question
#     if memory_block.strip():
#         final_question = f"{memory_block}User question:\n{question}"

#     # ---------------------------
#     # 2. RAG + LLM
#     # ---------------------------

#     qa_chain = RetrievalQA.from_chain_type(
#         llm=load_llm(),
#         chain_type="stuff",
#         retriever=vector_db.as_retriever(search_kwargs={"k": 3}),
#         return_source_documents=True,
#         chain_type_kwargs={"prompt": prompt}
#     )

#     result = qa_chain.invoke({"query": final_question})

#     # ---------------------------
#     # 3. RESPONSE (✅ FIXED)
#     # ---------------------------

#     answer_text = result["result"].strip().lower()

#     sources = []

#     # Attach sources ONLY if answer is grounded in retrieved docs
#     if not (
#         answer_text.startswith("i do not know")
#         or answer_text.startswith("i don't know")
#     ):
#         sources = [
#             {"source": doc.metadata.get("source")}
#             for doc in result.get("source_documents", [])
#             if doc.metadata.get("source")
#         ]

#     return {
#         "answer": result["result"],
#         "sources": sources,
#         "model": MODEL_NAME,
#         "disclaimer": (
#             "This is an AI-assisted medical information system. "
#             "It is not a substitute for professional medical advice."
#         )
#     }

