from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.router import api_router
from app.core.config import settings
from app.core.logging import setup_logging
from app.core.exceptions import register_exception_handlers


def create_app() -> FastAPI:
    """
    Application factory.
    Keeps app creation explicit and testable.
    """
    setup_logging()

    app = FastAPI(
        title=settings.APP_NAME,
        version=settings.APP_VERSION,
        debug=settings.DEBUG,
    )

    # -------------------------------
    # Middleware
    # -------------------------------
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # -------------------------------
    # Routers
    # -------------------------------
    app.include_router(api_router)

    # -------------------------------
    # Exceptions
    # -------------------------------
    register_exception_handlers(app)

    # -------------------------------
    # Health Check
    # -------------------------------
    @app.get("/health", tags=["system"])
    def health_check():
        return {
            "status": "ok",
            "service": settings.APP_NAME,
            "version": settings.APP_VERSION,
        }

    return app


app = create_app()
