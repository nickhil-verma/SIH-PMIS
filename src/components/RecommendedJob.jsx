"use client";

import React, { useEffect, useState, useCallback, useMemo } from "react";
import {
  Briefcase,
  MapPin,
  Building2,
  ExternalLink,
  Calendar,
  Search,
  TrendingUp,
} from "lucide-react";

const STORAGE_KEY = "jobSearchState";
const API_URL = process.env.NEXT_PUBLIC_API_URL;
const SECONDARY_API_URL = process.env.NEXT_PUBLIC_SECONDARY_API_URL;

// --- Modern Job Card ---
const JobCard = ({ job, rank }) => {
  const formatDate = (dateString) => {
    if (!dateString) return "Recently posted";
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return `${Math.floor(diffDays / 30)} months ago`;
  };

  return (
    <div className="group relative bg-gradient-to-br from-white to-orange-50/30 border border-orange-200/60 rounded-2xl p-6 shadow-sm hover:shadow-xl hover:border-orange-300 transition-all duration-300 hover:-translate-y-1">
      {/* Accent corner */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-orange-400/10 to-transparent rounded-bl-full rounded-tr-2xl"></div>

      {/* Rank Badge */}
      {rank && rank <= 5 && (
        <div className="absolute -top-3 -left-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
          #{rank}
        </div>
      )}

      {/* Header */}
      <div className="relative">
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors line-clamp-2 leading-tight">
              {job.job_title}
            </h3>
          </div>

          {/* Company Logo or Briefcase */}
          <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl flex items-center justify-center shadow-lg overflow-hidden">
            {job.company_image ? (
              <img
                src={job.company_image}
                alt={job.company || "Company Logo"}
                className="w-full h-full object-cover"
              />
            ) : (
              <Briefcase className="w-6 h-6 text-white" />
            )}
          </div>
        </div>

        {/* Company Info */}
        <div className="space-y-2 mb-4">
          <div className="flex items-center gap-2 text-gray-700">
            <Building2 className="w-4 h-4 text-orange-500 flex-shrink-0" />
            <span className="font-medium text-sm truncate">
              {job.company || "Company Not Specified"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-600">
            <MapPin className="w-4 h-4 text-orange-500 flex-shrink-0" />
            <span className="text-sm truncate">
              {job.location || "Remote / Not Specified"}
            </span>
          </div>

          <div className="flex items-center gap-2 text-gray-500">
            <Calendar className="w-4 h-4 text-orange-400 flex-shrink-0" />
            <span className="text-xs">{formatDate(job.date_posted)}</span>
          </div>
        </div>

        {/* Description Preview */}
        {job.job_description && (
          <p className="text-sm text-gray-600 line-clamp-3 mb-4 leading-relaxed">
            {job.job_description}
          </p>
        )}

        {/* Additional Info Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {job.job_type && (
            <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-medium">
              {job.job_type}
            </span>
          )}
          {job.salary_range && (
            <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-medium">
              {job.salary_range}
            </span>
          )}
        </div>

        {/* Apply Button */}
        <a
          href={job.apply_url}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full px-4 py-3 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-xl text-sm font-semibold hover:from-orange-600 hover:to-orange-700 transition-all duration-200 shadow-md hover:shadow-lg group"
        >
          <span>View & Apply</span>
          <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </a>
      </div>
    </div>
  );
};

const RecommendedJob = () => {
  const email =
    typeof window !== "undefined" ? localStorage.getItem("email") : null;

  // --- State ---
  const initialState = useMemo(() => {
    try {
      const storedState = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
      return {
        searchTerm: storedState?.searchTerm || "",
        sortOrder: storedState?.sortOrder || "latest",
        currentPage: storedState?.currentPage || 1,
      };
    } catch {
      return { searchTerm: "", sortOrder: "latest", currentPage: 1 };
    }
  }, []);

  const [skills, setSkills] = useState([]);
  const [searchTerm, setSearchTerm] = useState(initialState.searchTerm);
  const [sortOrder, setSortOrder] = useState(initialState.sortOrder);
  const [allJobs, setAllJobs] = useState([]);
  const [displayedJobs, setDisplayedJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [skillsLoading, setSkillsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(initialState.currentPage);
  const [limit] = useState(9);
  const [totalPages, setTotalPages] = useState(1);

  // --- Fetch skills first ---
  const fetchSkills = useCallback(async () => {
    if (!email) return;

    setSkillsLoading(true);
    try {
      const resumeRes = await fetch(`${API_URL}/api/resume?email=${email}`);
      const resumeData = await resumeRes.json();
      const resumes = resumeData.resumes || [];
      const skillsRaw = resumes[0]?.data?.skills || "";

      const skillList = skillsRaw
        .split(",")
        .map((s) => s.trim().toLowerCase())
        .filter(Boolean)
        .slice(0, 10);

      setSkills(skillList);
      setSearchTerm(skillList.join("||"));
    } catch (error) {
      console.error("❌ Failed to fetch skills:", error);
      setSkills([]);
    } finally {
      setSkillsLoading(false);
    }
  }, [email]);

  // --- Fetch jobs after skills ---
  const fetchAllJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${SECONDARY_API_URL}/api/jobs?limit=5000`);
      const data = await res.json();
      setAllJobs(data.jobs || []);
    } catch (error) {
      console.error("❌ Failed to fetch jobs:", error);
      setAllJobs([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch skills first, then jobs
  useEffect(() => {
    if (email) {
      fetchSkills();
    }
  }, [fetchSkills, email]);

  useEffect(() => {
    if (!skillsLoading && skills.length > 0) {
      fetchAllJobs();
    }
  }, [skillsLoading, skills, fetchAllJobs]);

  // --- Filter, sort, paginate ---
  useEffect(() => {
    const orKeywords = searchTerm
      .split("||")
      .map((k) => k.trim().toLowerCase())
      .filter(Boolean);

    let filtered = allJobs.filter((job) => {
      if (orKeywords.length === 0) return true;
      const title = (job.job_title || "").toLowerCase();
      const desc = (job.job_description || "").toLowerCase();
      return orKeywords.some((k) => title.includes(k) || desc.includes(k));
    });

    filtered.sort((a, b) => {
      const dateA = new Date(a.date_posted || "2000-01-01");
      const dateB = new Date(b.date_posted || "2000-01-01");
      return sortOrder === "latest" ? dateB - dateA : dateA - dateB;
    });

    const pages = Math.max(1, Math.ceil(filtered.length / limit));
    const page = Math.min(currentPage, pages);

    setDisplayedJobs(filtered);
    setTotalPages(pages);
    setCurrentPage(page);

    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ searchTerm, sortOrder, currentPage: page })
    );
  }, [allJobs, sortOrder, searchTerm, limit, currentPage]);

  const paginatedJobs = displayedJobs.slice(
    (currentPage - 1) * limit,
    currentPage * limit
  );

  // --- Render ---
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50/30 via-white to-orange-50/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-100 rounded-full mb-4">
            <TrendingUp className="w-4 h-4 text-orange-600" />
            <span className="text-sm font-medium text-orange-700">
              AI-Powered Job Matching
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mb-3">
            Perfect Jobs For{" "}
            <span className="bg-gradient-to-r from-orange-500 to-orange-600 bg-clip-text text-transparent">
              You
            </span>
          </h1>
          <p className="text-gray-600 text-lg">
            Curated based on your skills and experience
          </p>
        </div>

        {/* Skills Display */}
        {skills.length > 0 && (
          <div className="mb-8 p-6 bg-white rounded-2xl shadow-sm border border-orange-100">
            <div className="flex items-center gap-2 mb-3">
              <Search className="w-5 h-5 text-orange-500" />
              <h2 className="text-sm font-semibold text-gray-700">
                Matching jobs for your skills:
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg text-sm font-medium shadow-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-center gap-4 mb-8 p-6 bg-white rounded-2xl shadow-sm border border-orange-100">
          <div className="flex-1 w-full relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              className="w-full pl-12 pr-5 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent bg-gray-50 text-gray-600 text-sm font-medium"
              value={`${displayedJobs.length} jobs found matching your profile`}
              readOnly
            />
          </div>
          <select
            className="w-full sm:w-auto px-5 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent bg-white font-medium text-sm cursor-pointer"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="latest">⏱️ Latest First</option>
            <option value="oldest">📅 Oldest First</option>
          </select>
        </div>

        {/* Job list */}
        {loading || skillsLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-600 rounded-full animate-spin mb-4"></div>
            <p className="text-gray-600 font-medium">
              {skillsLoading ? "Analyzing your skills..." : "Finding perfect jobs..."}
            </p>
          </div>
        ) : paginatedJobs.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {paginatedJobs.map((job, idx) => (
              <JobCard
                key={idx}
                job={job}
                rank={(currentPage - 1) * limit + idx + 1} // Pass absolute rank
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Briefcase className="w-10 h-10 text-orange-500" />
            </div>
            <p className="text-gray-600 text-lg font-medium">
              No jobs found matching your criteria
            </p>
            <p className="text-gray-500 text-sm mt-2">
              Try adjusting your search filters
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-col sm:flex-row justify-center items-center mt-12 gap-4">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1 || loading}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                currentPage === 1 || loading
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-white border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white shadow-sm hover:shadow-md"
              }`}
            >
              ← Previous
            </button>

            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-gray-900">{currentPage}</span>
              <span className="text-gray-400">/</span>
              <span className="text-lg text-gray-600">{totalPages}</span>
            </div>

            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || loading}
              className={`px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-200 ${
                currentPage === totalPages || loading
                  ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                  : "bg-white border-2 border-orange-500 text-orange-600 hover:bg-orange-500 hover:text-white shadow-sm hover:shadow-md"
              }`}
            >
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecommendedJob;
