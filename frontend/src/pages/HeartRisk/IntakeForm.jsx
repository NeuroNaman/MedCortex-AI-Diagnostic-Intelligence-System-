




// import { useState } from "react";
// import { motion } from "framer-motion";

// export default function IntakeForm({ onSubmit }) {
//   const [formData, setFormData] = useState({
//     gender: "male",
//     race: "black_only_non_hispanic",
//     age_category: "Age_80_or_older",

//     general_health: "poor",

//     heart_attack: "yes",
//     stroke: "yes",
//     kidney_disease: "yes",
//     diabetes: "yes",
//     asthma: "current_asthma",
//     depressive_disorder: "yes",
//     walking_difficulty: "yes",

//     bmi: "obese_bmi_30_or_more",

//     health_care_provider: "no",
//     could_not_afford_doctor: "yes",
//     last_checkup: "5+_years_ago",

//     smoking_status: "current_smoker_every_day",
//     sleep_category: "very_short_sleep_0_to_3_hours",
//     drinks_category: "very_high_consumption_more_than_20_drinks",
//     binge_drinking: "yes",
//     exercise_status: "no",

//     physical_health_status: "14_plus_days_not_good",
//     mental_health_status: "14_plus_days_not_good",
//   });

//   const handleChange = (key, value) => {
//     setFormData((prev) => ({
//       ...prev,
//       [key]: value,
//     }));
//   };

//   const renderSelect = (label, key, options) => (
//     <div className="mb-5">
//       <label className="block text-xs uppercase tracking-wide text-gray-400 mb-2">
//         {label}
//       </label>
//       <select
//         value={formData[key]}
//         onChange={(e) => handleChange(key, e.target.value)}
//         className="w-full bg-[#0b1020] border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-purple-500 transition"
//       >
//         {options.map((opt) => (
//           <option key={opt} value={opt}>
//             {opt.replace(/_/g, " ")}
//           </option>
//         ))}
//       </select>
//     </div>
//   );

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       className="max-w-7xl mx-auto bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 shadow-2xl"
//     >
//       <h2 className="text-2xl font-semibold text-center text-purple-300 mb-14">
//         Clinical Risk Data Intake
//       </h2>

//       {/* ================= TWO COLUMN GRID ================= */}
//       <div className="grid md:grid-cols-2 gap-14">

//         {/* LEFT COLUMN */}
//         <div>

//           {/* DEMOGRAPHICS */}
//           <div className="mb-10">
//             <h3 className="text-sm font-semibold text-purple-400 mb-6 uppercase tracking-wider">
//               Demographics
//             </h3>

//             {renderSelect("Gender", "gender", ["male", "female"])}

//             {renderSelect("Race", "race", [
//               "black_only_non_hispanic",
//               "white_only_non_hispanic",
//               "hispanic",
//               "other",
//             ])}

//             {renderSelect("Age Category", "age_category", [
//               "Age_18_to_24",
//               "Age_25_to_29",
//               "Age_30_to_34",
//               "Age_35_to_39",
//               "Age_40_to_44",
//               "Age_45_to_49",
//               "Age_50_to_54",
//               "Age_55_to_59",
//               "Age_60_to_64",
//               "Age_65_to_69",
//               "Age_70_to_74",
//               "Age_75_to_79",
//               "Age_80_or_older",
//             ])}
//           </div>

//           {/* MEDICAL HISTORY */}
//           <div>
//             <h3 className="text-sm font-semibold text-purple-400 mb-6 uppercase tracking-wider">
//               Medical History
//             </h3>

//             {renderSelect("General Health", "general_health", [
//               "excellent",
//               "very_good",
//               "good",
//               "fair",
//               "poor",
//             ])}

//             {[
//               "heart_attack",
//               "stroke",
//               "kidney_disease",
//               "diabetes",
//               "depressive_disorder",
//               "walking_difficulty",
//             ].map((field) =>
//               renderSelect(
//                 field.replace(/_/g, " "),
//                 field,
//                 ["yes", "no"]
//               )
//             )}

//             {renderSelect("Asthma", "asthma", [
//               "never_asthma",
//               "former_asthma",
//               "current_asthma",
//             ])}
//           </div>

//         </div>

//         {/* RIGHT COLUMN */}
//         <div>

//           {/* LIFESTYLE */}
//           <div className="mb-10">
//             <h3 className="text-sm font-semibold text-purple-400 mb-6 uppercase tracking-wider">
//               Lifestyle & Behavior
//             </h3>

//             {renderSelect("Smoking Status", "smoking_status", [
//               "never_smoked",
//               "former_smoker",
//               "current_smoker_some_days",
//               "current_smoker_every_day",
//             ])}

//             {renderSelect("Sleep Category", "sleep_category", [
//               "normal_sleep_7_to_8_hours",
//               "short_sleep_4_to_6_hours",
//               "very_short_sleep_0_to_3_hours",
//             ])}

//             {renderSelect("Alcohol Consumption", "drinks_category", [
//               "no_drinks",
//               "low_consumption",
//               "moderate_consumption",
//               "very_high_consumption_more_than_20_drinks",
//             ])}

//             {renderSelect("Binge Drinking", "binge_drinking", [
//               "yes",
//               "no",
//             ])}

//             {renderSelect("Exercise Status", "exercise_status", [
//               "yes",
//               "no",
//             ])}
//           </div>

//           {/* ACCESS & HEALTH STATUS */}
//           <div>
//             <h3 className="text-sm font-semibold text-purple-400 mb-6 uppercase tracking-wider">
//               Health Access & Status
//             </h3>

//             {renderSelect("BMI Category", "bmi", [
//               "underweight_bmi_less_than_18_5",
//               "normal_bmi_18_5_to_24_9",
//               "overweight_bmi_25_to_29_9",
//               "obese_bmi_30_or_more",
//             ])}

//             {renderSelect("Health Care Provider", "health_care_provider", [
//               "yes",
//               "no",
//             ])}

//             {renderSelect("Could Not Afford Doctor", "could_not_afford_doctor", [
//               "yes",
//               "no",
//             ])}

//             {renderSelect("Last Checkup", "last_checkup", [
//               "within_past_year",
//               "1_to_2_years_ago",
//               "3_to_5_years_ago",
//               "5+_years_ago",
//             ])}

//             {renderSelect("Physical Health Status", "physical_health_status", [
//               "0_days_not_good",
//               "1_to_13_days_not_good",
//               "14_plus_days_not_good",
//             ])}

//             {renderSelect("Mental Health Status", "mental_health_status", [
//               "0_days_not_good",
//               "1_to_13_days_not_good",
//               "14_plus_days_not_good",
//             ])}
//           </div>

//         </div>
//       </div>

//       {/* CTA */}
//       <div className="text-center mt-16">
//         <button
//           onClick={() => onSubmit(formData)}
//           className="bg-gradient-to-r from-purple-500 to-indigo-500 px-12 py-4 rounded-xl text-lg font-semibold hover:opacity-90 transition shadow-lg"
//         >
//           Run Cardiovascular Risk Assessment
//         </button>
//       </div>
//     </motion.div>
//   );
// }




import { useState } from "react";
import { motion } from "framer-motion";

export default function IntakeForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    gender: "male",
    race: "black_only_non_hispanic",
    age_category: "Age_80_or_older",

    general_health: "poor",

    heart_attack: "yes",
    stroke: "yes",
    kidney_disease: "yes",
    diabetes: "yes",
    asthma: "current_asthma",
    depressive_disorder: "yes",
    walking_difficulty: "yes",

    bmi: "obese_bmi_30_or_more",

    health_care_provider: "no",
    could_not_afford_doctor: "yes",
    last_checkup: "5+_years_ago",

    smoking_status: "current_smoker_every_day",
    sleep_category: "very_short_sleep_0_to_3_hours",
    drinks_category: "very_high_consumption_more_than_20_drinks",
    binge_drinking: "yes",
    exercise_status: "no",

    physical_health_status: "14_plus_days_not_good",
    mental_health_status: "14_plus_days_not_good",
  });

  const handleChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const renderSelect = (label, key, options) => (
    <div className="mb-5 group relative z-20">
      <label className="block text-[9px] font-mono uppercase tracking-[0.2em] text-zinc-500 mb-2 group-hover:text-emerald-500/70 transition-colors">
        {label}
      </label>
      <div className="relative">
        <select
          value={formData[key]}
          onChange={(e) => handleChange(key, e.target.value)}
          className="w-full bg-[#050706]/80 border border-white/5 rounded-lg px-4 py-3 text-xs font-mono text-emerald-50/80 appearance-none focus:outline-none focus:border-emerald-500/50 focus:bg-emerald-900/10 transition-all cursor-pointer shadow-inner"
        >
          {options.map((opt) => (
            <option key={opt} value={opt} className="bg-[#050706] text-zinc-300">
              {opt.replace(/_/g, " ").toUpperCase()}
            </option>
          ))}
        </select>
        {/* Custom Terminal-Style Arrow */}
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
          <span className="text-emerald-500/50 text-[10px]">▼</span>
        </div>
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-5xl mx-auto relative"
      style={{ transformStyle: "preserve-3d" }}
    >
      {/* 3D Depth Shadow matching the reference */}
      <div className="absolute inset-0 bg-emerald-500/5 translate-z-[-20px] blur-xl rounded-2xl" />

      <div className="relative bg-zinc-900/40 border border-emerald-500/20 backdrop-blur-md p-8 md:p-12 rounded-2xl shadow-2xl overflow-hidden">
        
        {/* Internal Scanline Effect */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(16,185,129,0.02)_1px,transparent_1px)] bg-[size:100%_3px] pointer-events-none" />

        {/* Panel Header matching the image */}
        <div className="flex items-center justify-between mb-12 relative z-10 border-b border-emerald-500/10 pb-6">
          <div className="space-y-1">
            <h2 className="text-[10px] font-mono text-emerald-500 uppercase tracking-widest">Patient_Telemetry.sys</h2>
            <div className="h-[1px] w-16 bg-gradient-to-r from-emerald-500 to-transparent" />
          </div>
          
          {/* Status Indicator */}
          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5">
            <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_10px_#10b981]" />
            <span className="text-[8px] font-mono text-emerald-400 uppercase tracking-widest">Ready</span>
          </div>
        </div>

        {/* ================= TWO COLUMN GRID ================= */}
        <div className="grid md:grid-cols-2 gap-x-16 gap-y-4 relative z-10">

          {/* LEFT COLUMN */}
          <div>
            {/* DEMOGRAPHICS */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-1 bg-zinc-600 rounded-full" />
                <h3 className="text-[11px] font-mono text-zinc-300 uppercase tracking-[0.2em]">
                  Demographics
                </h3>
              </div>

              <div className="pl-4 border-l border-white/5">
                {renderSelect("Gender", "gender", ["male", "female"])}
                {renderSelect("Race", "race", [
                  "black_only_non_hispanic",
                  "white_only_non_hispanic",
                  "hispanic",
                  "other",
                ])}
                {renderSelect("Age Category", "age_category", [
                  "Age_18_to_24", "Age_25_to_29", "Age_30_to_34", "Age_35_to_39",
                  "Age_40_to_44", "Age_45_to_49", "Age_50_to_54", "Age_55_to_59",
                  "Age_60_to_64", "Age_65_to_69", "Age_70_to_74", "Age_75_to_79",
                  "Age_80_or_older",
                ])}
              </div>
            </div>

            {/* MEDICAL HISTORY */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-1 bg-zinc-600 rounded-full" />
                <h3 className="text-[11px] font-mono text-zinc-300 uppercase tracking-[0.2em]">
                  Medical History
                </h3>
              </div>

              <div className="pl-4 border-l border-white/5">
                {renderSelect("General Health", "general_health", [
                  "excellent", "very_good", "good", "fair", "poor",
                ])}

                {[
                  "heart_attack", "stroke", "kidney_disease",
                  "diabetes", "depressive_disorder", "walking_difficulty",
                ].map((field) =>
                  renderSelect(field.replace(/_/g, " "), field, ["yes", "no"])
                )}

                {renderSelect("Asthma", "asthma", [
                  "never_asthma", "former_asthma", "current_asthma",
                ])}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div>
            {/* LIFESTYLE */}
            <div className="mb-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-1 bg-zinc-600 rounded-full" />
                <h3 className="text-[11px] font-mono text-zinc-300 uppercase tracking-[0.2em]">
                  Lifestyle & Behavior
                </h3>
              </div>

              <div className="pl-4 border-l border-white/5">
                {renderSelect("Smoking Status", "smoking_status", [
                  "never_smoked", "former_smoker",
                  "current_smoker_some_days", "current_smoker_every_day",
                ])}
                {renderSelect("Sleep Category", "sleep_category", [
                  "normal_sleep_7_to_8_hours", "short_sleep_4_to_6_hours",
                  "very_short_sleep_0_to_3_hours",
                ])}
                {renderSelect("Alcohol Consumption", "drinks_category", [
                  "no_drinks", "low_consumption", "moderate_consumption",
                  "very_high_consumption_more_than_20_drinks",
                ])}
                {renderSelect("Binge Drinking", "binge_drinking", ["yes", "no"])}
                {renderSelect("Exercise Status", "exercise_status", ["yes", "no"])}
              </div>
            </div>

            {/* ACCESS & HEALTH STATUS */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-1 bg-zinc-600 rounded-full" />
                <h3 className="text-[11px] font-mono text-zinc-300 uppercase tracking-[0.2em]">
                  Health Access & Status
                </h3>
              </div>

              <div className="pl-4 border-l border-white/5">
                {renderSelect("BMI Category", "bmi", [
                  "underweight_bmi_less_than_18_5", "normal_bmi_18_5_to_24_9",
                  "overweight_bmi_25_to_29_9", "obese_bmi_30_or_more",
                ])}
                {renderSelect("Health Care Provider", "health_care_provider", ["yes", "no"])}
                {renderSelect("Could Not Afford Doctor", "could_not_afford_doctor", ["yes", "no"])}
                {renderSelect("Last Checkup", "last_checkup", [
                  "within_past_year", "1_to_2_years_ago",
                  "3_to_5_years_ago", "5+_years_ago",
                ])}
                {renderSelect("Physical Health Status", "physical_health_status", [
                  "0_days_not_good", "1_to_13_days_not_good", "14_plus_days_not_good",
                ])}
                {renderSelect("Mental Health Status", "mental_health_status", [
                  "0_days_not_good", "1_to_13_days_not_good", "14_plus_days_not_good",
                ])}
              </div>
            </div>
          </div>
        </div>

        {/* CTA BUTTON */}
        <div className="mt-16 pt-8 border-t border-emerald-500/10 flex justify-end relative z-10">
          <button
            onClick={() => onSubmit(formData)}
            className="group relative flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/40 px-8 py-4 rounded-lg hover:bg-emerald-500/20 transition-all duration-300"
          >
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-[0.2em] group-hover:text-emerald-300">
              Run Risk Analysis
            </span>
            <div className="w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_8px_#10b981]" />
          </button>
        </div>

      </div>
    </motion.div>
  );
}