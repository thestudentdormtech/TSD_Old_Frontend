import React, { useState } from "react";
import NavigationButtons from "../../components/NavigationButtons";
import toast from "react-hot-toast";

// ====== TYPES ======
type Emirate = "Dubai" | "Abu Dhabi" | "Sharjah" | "Ajman" | "Fujairah" | "RAK" | "UAQ";
type RoleType = "Internship" | "Part-Time" | "Full-Time";
type WorkMode = "On-Site" | "Hybrid" | "Remote";
type Eligibility = "Students only" | "Fresh/recent graduates";
type ApplicationMethod = "URL to application" | "Email to send CV/portfolio";

interface FormData {
  fullName: string;
  designation: string;
  phone: string;
  email: string;
  company: string;
  website?: string;
  roleType: RoleType[];
  workmode: WorkMode[];
  locations: Emirate[];
  openings: string;
  duration: string;
  urgentHiring: "Yes" | "No";
  eligibility: Eligibility[];
  preferredStart?: string;
  applyMethod: ApplicationMethod[];
  applicationDeadline?: string;
  notes?: string;
  consent: boolean;
}

// ====== CONSTANTS ======
const EMIRATES: Emirate[] = ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Fujairah", "RAK", "UAQ"];
const ROLE_TYPES: RoleType[] = ["Internship", "Part-Time", "Full-Time"];
const WORK_MODE: WorkMode[] = ["On-Site", "Hybrid", "Remote"];
const ELIGIBILITY: Eligibility[] = ["Students only", "Fresh/recent graduates"];
const APPLY_METHOD: ApplicationMethod[] = ["URL to application", "Email to send CV/portfolio"];
const getTodayISO = () => new Date().toISOString().split("T")[0];

// ====== INITIAL STATE ======
const initialFormData: FormData = {
  fullName: "",
  designation: "",
  phone: "",
  email: "",
  company: "",
  website: "",
  roleType: [],
  workmode: [],
  locations: [],
  openings: "",
  duration: "",
  urgentHiring: "Yes",
  eligibility: [],
  preferredStart: getTodayISO(),
  applyMethod: [],
  applicationDeadline: "",
  notes: "",
  consent: false,
};

// ====== LABELS / ERRORS ======
const Label: React.FC<{ htmlFor?: string; required?: boolean; children: React.ReactNode }> = ({
  htmlFor,
  required,
  children,
}) => (
  <label htmlFor={htmlFor} className="block text-sm font-medium text-gray-700">
    {children} {required && <span className="text-red-600">*</span>}
  </label>
);

const FieldError: React.FC<{ message?: string }> = ({ message }) =>
  message ? <p className="mt-1 text-sm text-red-600">{message}</p> : null;

// ====== MAIN COMPONENT ======
export default function CareersInterestForm() {
  const [data, setData] = useState<FormData>(initialFormData);
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});

  // ---- Utility Handlers ----
  const update = <K extends keyof FormData>(key: K, value: FormData[K]) =>
    setData((prev) => ({ ...prev, [key]: value }));

  const toggleArrayItem = <K extends keyof FormData>(key: K, value: any) => {
    setData((prev) => {
      const arr = new Set<any>((prev[key] as any[]) ?? []);
      arr.has(value) ? arr.delete(value) : arr.add(value);
      return { ...prev, [key]: Array.from(arr) as any };
    });
  };

  // ---- Validation ----
  const validate = (): boolean => {
    const next: Partial<Record<keyof FormData, string>> = {};

    if (!data.company.trim()) next.company = "Company name is required";
    if (!data.fullName.trim()) next.fullName = "Contact name is required";
    if (!data.designation.trim()) next.designation = "Designation is required";
    if (!data.phone.trim()) next.phone = "Phone number is required";
    if (!data.email.trim()) next.email = "Email is required";

    if (!data.roleType.length) next.roleType = "Select at least one role type";
    if (!data.workmode.length) next.workmode = "Select at least one work mode";
    if (!data.applyMethod.length)
      next.applyMethod = "Select at least one application method";

    if (!data.openings.trim()) next.openings = "Number of openings required";
    if (!data.locations.length) next.locations = "Select at least one location";
    if (!data.consent) next.consent = "Please agree to be contacted";

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  // ---- Submit ----
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast.error("Please fill in all required fields before submitting.");
      return;
    }

    setBusy(true);
    try {
      const payload = {
        ...data,
        submittedAt: new Date().toISOString(),
      };
      



      await fetch("https://tsd-backend-wxzv.onrender.com/careers-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      toast.success("✅ Inquiry submitted successfully!");
      setSubmitted(true);
      setData(initialFormData);
    } catch (err) {
      console.error(err);
      toast.error("❌ Failed to submit. Please try again later.");
    } finally {
      setBusy(false);
    }
  };

  // ---- Thank You Screen ----
  if (submitted)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#F1EFE7] text-center px-4">
        <div className="bg-white p-8 rounded-2xl border shadow-md max-w-2xl">
          <h2 className="text-2xl font-bold text-[#004AAD] mb-3">
            Thanks! Your inquiry has been received.
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Your interest in listing with <strong>The Student Dorm (TSD)</strong> has been successfully submitted.
            <br />
            Our Partnerships team will contact you via email within{" "}
            <strong>1–2 business days</strong> to guide you through the next steps.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-6 bg-[#F9943B] hover:bg-[#e68024] text-white font-semibold px-6 py-3 rounded-xl transition"
          >
            Submit Another Response
          </button>
        </div>
      </div>
    );

  // ---- Main Form ----
  return (
    <main className="bg-[#F1EFE7] min-h-screen">
      {/* HERO */}
      <section>
        <div className="relative w-full min-h-[75vh] overflow-hidden flex items-center justify-center">
          <div className="absolute inset-0 bg-[url('/images/careers_form_bg.png')] bg-no-repeat bg-top sm:bg-center bg-cover"></div>
          <div className="absolute inset-0 bg-black/10"></div>

          <div className="relative z-10 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-tsd-orange drop-shadow-md font-garamond">
              Post Student Jobs with TSD
            </h1>
            <p className="mt-1 text-[#F1EFE7] text-lg max-w-3xl mx-auto leading-relaxed">
              Reach thousands of university students across the UAE.
              <br /> Please fill in the details below and our team will get in touch within 1–2 working days.
            </p>
          </div>
        </div>
      </section>

      {/* FORM CONTAINER */}
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 py-12 bg-gradient-to-r from-[#004AAD]/70 via-[#02066F]/70 to-[#F9943B]/70 rounded-xl shadow-lg mt-[-5rem]">
        <form onSubmit={onSubmit} className="space-y-10">
          {/* === 1. CONTACT INFO === */}
          <section className="bg-white rounded-2xl border p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-[#004AAD] mb-2">1. Contact Information</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Label required>Company Name</Label>
                <input required className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
                  value={data.company} onChange={(e) => update("company", e.target.value)} />
                <FieldError message={errors.company} />
              </div>
              <div>
                <Label required>Contact Name</Label>
                <input required className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
                  value={data.fullName} onChange={(e) => update("fullName", e.target.value)} />
                <FieldError message={errors.fullName} />
              </div>
              <div>
                <Label required>Designation</Label>
                <input required className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
                  value={data.designation} onChange={(e) => update("designation", e.target.value)} />
                <FieldError message={errors.designation} />
              </div>
              <div>
                <Label required>Phone</Label>
                <input required className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
                  value={data.phone} onChange={(e) => update("phone", e.target.value)} />
                <FieldError message={errors.phone} />
              </div>
              <div>
                <Label required>Email</Label>
                <input required type="email" className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
                  value={data.email} onChange={(e) => update("email", e.target.value)} />
                <FieldError message={errors.email} />
              </div>
              <div className="md:col-span-2">
                <Label>Website (Optional)</Label>
                <input className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
                  value={data.website} onChange={(e) => update("website", e.target.value)} />
              </div>
            </div>
          </section>

          {/* === 2. ROLE DETAILS === */}
          <section className="bg-white rounded-2xl border p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-[#004AAD] mb-2">2. Role Details</h2>

            {/* Role Type */}
            <Label required>Role Type</Label>
            <div className="mt-2 space-y-2">
              {ROLE_TYPES.map((type) => (
                <label key={type} className="flex items-center gap-2">
                  <input type="checkbox" checked={data.roleType.includes(type)} onChange={() => toggleArrayItem("roleType", type)}
                    className="w-5 h-5 accent-tsd-orange" /> {type}
                </label>
              ))}
              <FieldError message={errors.roleType} />
            </div>

            {/* Work Mode */}
            <div className="mt-6">
              <Label required>Work Mode</Label>
              <div className="mt-2 space-y-2">
                {WORK_MODE.map((m) => (
                  <label key={m} className="flex items-center gap-2">
                    <input type="checkbox" checked={data.workmode.includes(m)} onChange={() => toggleArrayItem("workmode", m)}
                      className="w-5 h-5 accent-tsd-orange" /> {m}
                  </label>
                ))}
              </div>
              <FieldError message={errors.workmode} />
            </div>

            {/* Locations */}
            <div className="mt-6">
              <Label required>Locations (select at least one)</Label>
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
                {EMIRATES.map((e) => (
                  <label key={e} className="flex items-center gap-2">
                    <input type="checkbox" checked={data.locations.includes(e)} onChange={() => toggleArrayItem("locations", e)}
                      className="w-5 h-5 accent-tsd-orange" /> {e}
                  </label>
                ))}
              </div>
              <FieldError message={errors.locations} />
            </div>

            {/* Urgent Hiring */}
            <div className="mt-6">
              <Label>Urgently Hiring?</Label>
              <div className="mt-2 space-y-2">
                {["Yes", "No"].map((o) => (
                  <label key={o} className="flex items-center gap-2">
                    <input type="radio" name="urgent" value={o} checked={data.urgentHiring === o}
                      onChange={() => update("urgentHiring", o as "Yes" | "No")} className="w-5 h-5 accent-tsd-blue" /> {o}
                  </label>
                ))}
              </div>
            </div>

            {/* Eligibility */}
            <div className="mt-6">
              <Label>Eligibility (optional)</Label>
              <div className="mt-2 space-y-2">
                {ELIGIBILITY.map((e) => (
                  <label key={e} className="flex items-center gap-2">
                    <input type="checkbox" checked={data.eligibility.includes(e)}
                      onChange={() => toggleArrayItem("eligibility", e)} className="w-5 h-5 accent-tsd-orange" /> {e}
                  </label>
                ))}
              </div>
            </div>

            {/* Openings */}
            <div className="mt-6">
              <Label htmlFor="units" required>Number of Openings</Label>
              <input id="units" type="number" inputMode="numeric" min="1" step="1"
                className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
                value={data.openings} onChange={(e) => update("openings", e.target.value)}
                onKeyDown={(e) => { if (["e", "E", "+", "-", "."].includes(e.key)) e.preventDefault(); }}
                placeholder="E.g., 5" />
              <FieldError message={errors.openings} />
            </div>

            {/* Duration */}
            <div className="mt-6">
              <Label required>Duration (for job posting)</Label>
              <input required className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
                value={data.duration} onChange={(e) => update("duration", e.target.value)} placeholder="e.g., 3 months" />
            </div>
          </section>

          {/* === 3. START DATE === */}
          <section className="bg-white rounded-2xl border p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-[#004AAD] mb-2">3. Preferred Listing Start Date</h2>
            <Label>Select a Date</Label>
            <input type="date" className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
              value={data.preferredStart} onChange={(e) => update("preferredStart", e.target.value)} />
          </section>

          {/* === 4. APPLICATION PROCESS === */}
          <section className="bg-white rounded-2xl border p-8 shadow-sm">
            <Label required>Application Process</Label>
            <p className="text-sm text-gray-500 mb-2">How should students apply?</p>
            <div className="mt-2 space-y-2">
              {APPLY_METHOD.map((m) => (
                <label key={m} className="flex items-center gap-2">
                  <input type="checkbox" checked={data.applyMethod.includes(m)}
                    onChange={() => toggleArrayItem("applyMethod", m)} className="w-5 h-5 accent-tsd-orange" /> {m}
                </label>
              ))}
            </div>
            <FieldError message={errors.applyMethod} />

            {/* Application Deadline */}
            <div className="mt-6">
              <Label>Application Deadline (optional)</Label>
              <input type="date" className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
                value={data.applicationDeadline} onChange={(e) => update("applicationDeadline", e.target.value)} />
            </div>
          </section>

          {/* === 5. SHORT NOTES === */}
          <section className="bg-white rounded-2xl border p-8 shadow-sm">
            <h2 className="text-xl font-semibold text-[#004AAD] mb-2">5. Short Notes</h2>
            <textarea rows={4} className="mt-2 w-full rounded-lg border px-3 py-3.5 text-base focus:ring-2 focus:ring-tsd-orange focus:outline-none"
              placeholder="Additional Notes, Comments or Questions" value={data.notes}
              onChange={(e) => update("notes", e.target.value)} />
            <div className="mt-4 flex items-start gap-2">
              <input type="checkbox" checked={data.consent}
                onChange={(e) => update("consent", e.target.checked)} className="mt-1 w-5 h-5 accent-tsd-orange" />
              <span className="text-sm">I agree to be contacted by The Student Dorm <span className="text-red-600">*</span></span>
            </div>
            <FieldError message={errors.consent} />

            <button type="submit" disabled={busy || !data.consent}
              className="mt-6 w-full rounded-lg bg-gradient-to-r from-[#004AAD] to-[#F9943B] px-6 py-3 text-lg font-semibold text-white shadow-md hover:opacity-90 transition disabled:opacity-60">
              {busy ? "Submitting…" : "Submit"}
            </button>
          </section>
        </form>

        <footer className="mt-12 text-center text-xs text-gray-100">
          © {new Date().getFullYear()} The Student Dorm (TSD). All rights reserved.
        </footer>
      </div>

      <NavigationButtons />
    </main>
  );
}
