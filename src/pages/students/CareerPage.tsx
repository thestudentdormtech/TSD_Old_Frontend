import { useState, useEffect } from "react";
import { tsdJobs } from "../../data/tsdJobs";
import { beyondJobs } from "../../data/beyondJobs";
import { Job } from "../../data/job";
import { ChevronDown } from "lucide-react";
import NavigationButtons from "../../components/NavigationButtons";
import HeroSectionSmall from "../../components/HeroSectionSmall";

/* -------------------------
   Data / helpers
   ------------------------- */
const faqs = [
  {
    q: "Can I apply even if I’m a full-time student?",
    a: "Yes! All roles at TSD are remote/flexible and designed to accommodate class schedules.",
  },
  {
    q: "Will I receive a certificate?",
    a: "Absolutely. All interns and team members receive experience letters/certificates.",
  },
];

const departmentColors: Record<string, string> = {
  Marketing: "#E4DFEC",
  Technical: "#DCE6F1",
  Operations: "#F2DCDB",
  Finance: "#C8E4DF",
};

const highlightText = (text: string, query: string) => {
  if (!query) return text;
  try {
    const regex = new RegExp(`(${query})`, "gi");
    return text.split(regex).map((part, i) =>
      part.toLowerCase() === query.toLowerCase() ? (
        <mark key={i} className="bg-yellow-200 px-0.5">
          {part}
        </mark>
      ) : (
        part
      )
    );
  } catch {
    return text;
  }
};

/* -------------------------
   SideDrawer
   ------------------------- */
function SideDrawer({
  isOpen,
  onClose,
  children,
}: {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    if (isOpen) setVisible(true);
    else {
      const t = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(t);
    }
  }, [isOpen]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        className={`flex-1 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={onClose}
      />
      <div
        className={`w-72 bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* -------------------------
   JobFilters
   ------------------------- */
function JobFilters({
  searchQuery,
  setSearchQuery,
  selectedDepartments,
  toggleDepartment,
  selectedWorkType,
  setWorkType,
  selectedEmploymentType,
  setEmploymentType,
  clearFilters,
  closeDrawer,
}: {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  selectedDepartments: string[];
  toggleDepartment: (d: string) => void;
  selectedWorkType: string;
  setWorkType: (v: string) => void;
  selectedEmploymentType: string;
  setEmploymentType: (v: string) => void;
  clearFilters: () => void;
  closeDrawer?: () => void;
}) {
  return (
    <div className="p-4 h-fit max-h-[450px] overflow-y-auto">
      <h2 className="font-semibold text-lg mb-2">Filters</h2>

      <input
        type="text"
        placeholder="Search by title or keyword"
        className="w-full border p-2 rounded mb-3"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
      />

      <p className="font-medium text-base">Department</p>
      <div className="space-y-1">
        {Object.keys(departmentColors).map((dept) => (
          <label key={dept} className="flex items-center gap-2 text-sm text-[#02066F]">
            <input
              type="checkbox"
              checked={selectedDepartments.includes(dept)}
              onChange={() => toggleDepartment(dept)}
            />
            {dept}
          </label>
        ))}
      </div>

      <p className="font-medium text-base mt-3">Work Type</p>
      <select
        className="w-full border p-1 rounded text-sm text-[#02066F]"
        value={selectedWorkType}
        onChange={(e) => setWorkType(e.target.value)}
      >
        <option value="">All</option>
        <option value="Remote">Remote</option>
        <option value="On-site">On-site</option>
        <option value="Hybrid">Hybrid</option>
      </select>

      <p className="font-medium text-base mt-3">Employment</p>
      <select
        className="w-full border p-1 rounded text-sm text-[#02066F]"
        value={selectedEmploymentType}
        onChange={(e) => setEmploymentType(e.target.value)}
      >
        <option value="">All</option>
        <option value="Full-time">Full-time</option>
        <option value="Part-time">Part-time</option>
        <option value="Internship">Internship</option>
      </select>

      <button
        onClick={clearFilters}
        className="mt-3 w-full bg-red-500 text-white py-1 rounded text-sm"
      >
        Clear Filters
      </button>

      {closeDrawer && (
        <button
          onClick={closeDrawer}
          className="mt-2 w-full bg-gray-300 text-black py-1 rounded text-sm"
        >
          Close
        </button>
      )}
    </div>
  );
}

/* -------------------------
   JobSection
   ------------------------- */
function JobSection({
  jobs,
  searchQuery,
  setSearchQuery,
  selectedDepartments,
  setSelectedDepartments,
  toggleDepartment,
  selectedWorkType,
  setWorkType,
  selectedEmploymentType,
  setEmploymentType,
  drawerOpen,
  setDrawerOpen,
  isGrid = false,
  isTsd = false,
}: {
  jobs: Job[];
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  selectedDepartments: string[];
  setSelectedDepartments: (v: string[]) => void;
  toggleDepartment: (d: string) => void;
  selectedWorkType: string;
  setWorkType: (v: string) => void;
  selectedEmploymentType: string;
  setEmploymentType: (v: string) => void;
  drawerOpen: boolean;
  setDrawerOpen: (v: boolean) => void;
  isGrid?: boolean;
  isTsd?: boolean;
}) {
  const q = searchQuery.trim().toLowerCase();

  const filteredJobs = jobs.filter((job) => {
    const title = (job.title || "").toLowerCase();
    const matchesSearch =
      q === "" ||
      title.includes(q) ||
      job.keywords?.some((kw) => kw.toLowerCase().includes(q));

    return (
      matchesSearch &&
      (selectedDepartments.length === 0 || selectedDepartments.includes(job.department)) &&
      (selectedWorkType === "" || job.workType === selectedWorkType) &&
      (selectedEmploymentType === "" || job.employmentType === selectedEmploymentType)
    );
  });

  // Separate open and closed jobs
  const openJobs = filteredJobs.filter((job) => !(job as any).closed && !(job as any).comingSoon);
  const closedJobs = filteredJobs.filter((job) => (job as any).closed);
  const comingSoonJobs = filteredJobs.filter((job) => (job as any).comingSoon);

  const renderJobCard = (job: Job, index: number) => {
    const deptColor = departmentColors[job.department] || "#EEE";
    const isClosed = (job as any).closed;
    const bgColor = isClosed ? "bg-gray-100 grayscale opacity-80" : "bg-white";

    return (
      <div
        key={job.id ?? `${job.title}-${index}`}
        className={`relative group border rounded-lg p-4 shadow-sm mb-4 ${bgColor} transform transition duration-300 hover:scale-[1.02] hover:shadow-lg`}
      >
        {/* CLOSED WATERMARK */}
        {isClosed && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-lg">
         {/*    <div
              className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity duration-500"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, rgba(128,128,128,0.15) 0, rgba(128,128,128,0.15) 2px, transparent 2px, transparent 20px)",
              }}
            ></div> */}
            <div
  className="absolute inset-0 opacity-25 group-hover:opacity-40 transition-opacity duration-500 closed-shimmer"
></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-6xl font-extrabold text-gray-300/40 rotate-[-25deg] tracking-widest select-none transition-all duration-500 group-hover:text-gray-400/60">
                CLOSED
              </span>
            </div>
          </div>
        )}

        {/* Job Title + Apply */}
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-lg font-bold text-[#02066F]">{highlightText(job.title, searchQuery)}</h3>
          {!isClosed && job.applyUrl && (
            <a
              href={job.applyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-3 py-1 rounded-lg transition text-sm font-medium ${
                isTsd
                  ? "bg-tsd-orange text-white hover:bg-[#01044A]"
                  : "bg-blue-600 text-white hover:bg-blue-800"
              }`}
            >
              Apply
            </a>
          )}
        </div>

        {job.keywords?.length > 0 && (
          <ul className="flex flex-wrap gap-2 text-sm text-gray-600 mt-1">
            {job.keywords.map((kw, idx) => (
              <li key={idx} className="flex items-center gap-1">
                <span className="text-gray-400">•</span>
                <span>{highlightText(kw, searchQuery)}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex flex-wrap gap-2 mt-3">
          <span className="px-3 py-1 text-sm rounded-full text-white bg-blue-700">
            {job.workType}
          </span>
          <span className="px-3 py-1 text-sm rounded-full text-white bg-blue-700">
            {job.employmentType}
          </span>
          <span
            className="px-3 py-1 text-sm rounded-full"
            style={{ backgroundColor: deptColor }}
          >
            {job.department}
          </span>
        </div>
      </div>
    );
  };

  // Final list: open first, then closed
  const orderedJobs = [...openJobs, ...closedJobs];

  return (
    <div className="flex flex-col md:flex-row gap-6">
      {/* Filters sidebar */}
      <div className="hidden md:block md:w-64 flex-shrink-0 h-fit bg-gray-100 rounded-lg shadow-md">
        <JobFilters
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          selectedDepartments={selectedDepartments}
          toggleDepartment={toggleDepartment}
          selectedWorkType={selectedWorkType}
          setWorkType={setWorkType}
          selectedEmploymentType={selectedEmploymentType}
          setEmploymentType={setEmploymentType}
          clearFilters={() => {
            setSearchQuery("");
            setSelectedDepartments([]);
            setWorkType("");
            setEmploymentType("");
            setDrawerOpen(false);
          }}
        />
      </div>

      {/* Job list */}
      <div className="flex-1">
        {orderedJobs.length > 0 ? (
          isGrid ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {orderedJobs.map((job, idx) => renderJobCard(job, idx))}
            </div>
          ) : (
            orderedJobs.map((job, idx) => renderJobCard(job, idx))
          )
        ) : (
          <p className="text-gray-500 italic">No jobs currently available.</p>
        )}

        {/* Coming Soon */}
        {comingSoonJobs.length > 0 && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 mt-6">
            {comingSoonJobs.map((_, idx) => (
              <div
                key={`coming-soon-${idx}`}
                className="p-6 bg-gray-100 border border-dashed rounded-lg flex items-center justify-center text-gray-500 italic"
              >
                Coming Soon
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* -------------------------
   Main Page
   ------------------------- */
export default function CareerPage() {
  const [tsdSearchQuery, setTsdSearchQuery] = useState("");
  const [selectedTsdDepartments, setSelectedTsdDepartments] = useState<string[]>([]);
  const [selectedTsdWorkType, setSelectedTsdWorkType] = useState("");
  const [selectedTsdEmploymentType, setSelectedTsdEmploymentType] = useState("");
  const [tsdDrawerOpen, setTsdDrawerOpen] = useState(false);

  const [beyondSearchQuery, setBeyondSearchQuery] = useState("");
  const [selectedBeyondDepartments, setSelectedBeyondDepartments] = useState<string[]>([]);
  const [selectedBeyondWorkType, setSelectedBeyondWorkType] = useState("");
  const [selectedBeyondEmploymentType, setSelectedBeyondEmploymentType] = useState("");
  const [beyondDrawerOpen, setBeyondDrawerOpen] = useState(false);

  const toggleTsdDepartment = (dept: string) =>
    setSelectedTsdDepartments((prev) =>
      prev.includes(dept) ? prev.filter((d) => d !== dept) : [...prev, dept]
    );

  const toggleBeyondDepartment = (dept: string) =>
    setSelectedBeyondDepartments((prev) =>
      prev.includes(dept) ? prev.filter((d) => d !== dept) : [...prev, dept]
    );
    const [openIndexes, setOpenIndexes] = useState<number[]>([]);

  const toggleFAQ = (index: number) => {
    setOpenIndexes((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <div className="w-full">
      <HeroSectionSmall
        title="Careers & Internships"
        subtitle="Explore internships, part-time jobs, and career opportunities tailored for students in the UAE."
        icon="/icons/career.svg"
        image="/images/student-hero-careers.jpg"
      />

      {/* Beyond UAE Section */}
      <h2 className="text-3xl font-bold ml-4 mt-10 mb-4 text-[#02066F]">
        Career Opportunities in the UAE
      </h2>
      <JobSection
        jobs={beyondJobs}
        searchQuery={beyondSearchQuery}
        setSearchQuery={setBeyondSearchQuery}
        selectedDepartments={selectedBeyondDepartments}
        setSelectedDepartments={setSelectedBeyondDepartments}
        toggleDepartment={toggleBeyondDepartment}
        selectedWorkType={selectedBeyondWorkType}
        setWorkType={setSelectedBeyondWorkType}
        selectedEmploymentType={selectedBeyondEmploymentType}
        setEmploymentType={setSelectedBeyondWorkType}
        drawerOpen={beyondDrawerOpen}
        setDrawerOpen={setBeyondDrawerOpen}
        isGrid
      />

      {/*<hr className="my-8 border-gray-300" />*/}
      {/* === Careers Inquiry CTA (Styled like Provider Interest Banner) === */}
<section className="relative my-20 px-6">
  {/* Background gradient layer with curved shape */}
  <div className="absolute inset-0 bg-gradient-to-r from-[#02066F] to-[#004AAD] rounded-[2rem] shadow-2xl overflow-hidden before:absolute before:inset-0 before:bg-[url('/images/tsd-pattern-light.svg')] before:opacity-10"></div>

  {/* Decorative glow overlay */}
  <div className="absolute -inset-[1px] rounded-[2rem] bg-gradient-to-r from-[#F9943B]/60 to-[#F1EFE7]/30 blur-xl opacity-70"></div>

  {/* Content */}
  <div className="relative text-center py-16 px-8 sm:px-12 max-w-4xl mx-auto text-white">
    <h2 className="text-3xl sm:text-4xl font-bold mb-4 drop-shadow-md">
      Want to List Your Student Job or Internship?
    </h2>
    <p className="text-lg sm:text-xl text-gray-100 mb-8 leading-relaxed max-w-2xl mx-auto">
      Partner with <strong>The Student Dorm (TSD)</strong> to post openings, reach UAE university students, 
      and get visibility for your internships and student roles.
    </p>
    <a
      href="/students/CareersInterestForm"
      className="inline-block bg-[#F9943B] hover:bg-[#e68024] text-white font-semibold px-8 py-4 rounded-2xl shadow-lg transform hover:scale-[1.04] transition-all duration-300"
    >
      Submit a Careers Inquiry →
    </a>
  </div>

  {/* Decorative wave divider (bottom) */}
  <svg
    className="absolute bottom-0 left-0 w-full h-16 text-[#F1EFE7]"
    viewBox="0 0 1440 320"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      fill="currentColor"
      d="M0,96L60,117.3C120,139,240,181,360,176C480,171,600,117,720,117.3C840,117,960,171,1080,165.3C1200,160,1320,96,1380,64L1440,32V320H1380C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320H0Z"
    ></path>
  </svg>
</section>

{/* <hr className="my-8 border-gray-300" /> */}


      {/* TSD Section */}
      <h2 className="text-3xl font-bold ml-4 mt-10 mb-4 text-[#02066F]">
        Careers at TSD
      </h2>
      <JobSection
        jobs={tsdJobs}
        searchQuery={tsdSearchQuery}
        setSearchQuery={setTsdSearchQuery}
        selectedDepartments={selectedTsdDepartments}
        setSelectedDepartments={setSelectedTsdDepartments}
        toggleDepartment={toggleTsdDepartment}
        selectedWorkType={selectedTsdWorkType}
        setWorkType={setSelectedTsdWorkType}
        selectedEmploymentType={selectedTsdEmploymentType}
        setEmploymentType={setSelectedTsdEmploymentType}
        drawerOpen={tsdDrawerOpen}
        setDrawerOpen={setTsdDrawerOpen}
        isTsd
      />
        {/* Pitch Us Your Role */}
        <section className="py-16 px-6 bg-gradient-to-br from-white to-gray-50">
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
    {/* Pitch Your Role Box */}
    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-200">
      <h2 className="text-xl font-semibold text-tsd-blue mb-3">
        Can’t find your role?
      </h2>
      <p className="text-gray-700 leading-snug mb-2">
        <strong>Pitch us your skillset!</strong> If you're passionate about
        students, design, or coding, we want to hear from you.
      </p>
      <p className="text-gray-700">
        Email:{" "}
        <a
          href="mailto:thestudentdorm@gmail.com"
          className="text-tsd-orange underline hover:text-tsd-blue transition-colors"
        >
          thestudentdorm@gmail.com
        </a>{" "}
        with your CV and a short 2-sentence pitch.
      </p>
    </div>

    {/* FAQ Box */}
    <div className="p-6 bg-white rounded-xl shadow-md border border-gray-200 flex flex-col">
      <h2 className="text-2xl font-semibold text-tsd-blue mb-4">FAQs</h2>
      <div className="flex-1 overflow-y-auto max-h-[400px] space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border rounded-lg p-4 shadow-sm bg-white">
            <button
              onClick={() => toggleFAQ(i)}
              className="w-full flex justify-between items-center text-left"
            >
              <span className="font-medium text-gray-800">{faq.q}</span>
              <ChevronDown
                className={`h-5 w-5 text-gray-500 transition-transform ${
                  openIndexes.includes(i) ? "rotate-180" : ""
                }`}
              />
            </button>
            <div
              className={`overflow-hidden transition-all duration-300 ${
                openIndexes.includes(i) ? "max-h-40 mt-2" : "max-h-0"
              }`}
            >
              <p className="text-gray-600 leading-snug">{faq.a}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
     </div>
</section>
      <NavigationButtons />
    </div>
  );
}
