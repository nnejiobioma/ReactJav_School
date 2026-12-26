import 'server-only';
import type { Course, Lesson } from '@/types';
import { INITIAL_COURSES } from '@/lib/supabase/courseData';

/**
 * Built-in courses (shipped with the app) versus the saved course list (database
 * or file). The saved list can be older than the built-in content, so:
 * - a built-in course with a higher `content_version` replaces the saved copy
 *   (used when a whole course is rewritten);
 * - a built-in course added after the list was saved (see COURSES_ADDED_LATER)
 *   is added at the end;
 * - any lesson saved without a summary or tip gets the built-in one.
 * Otherwise what an admin has saved always wins.
 */
const BUILT_IN_BY_ID: Record<string, Course> = Object.fromEntries(INITIAL_COURSES.map((c) => [c.id, c]));

/** Built-in courses added after the first saved course lists, newest last. */
export const COURSES_ADDED_LATER: readonly string[] = ['crs_ai_agents_15', 'crs_python_beginner_16', 'crs_python_intermediate_17', 'crs_python_advanced_18', 'crs_claude_basics_19', 'crs_claude_work_20', 'crs_claude_build_21', 'crs_ai_video_content_22', 'crs_data_analysis_ai_23', 'crs_ai_for_business_24', 'crs_ai_freelancing_25', 'crs_ai_governance_26', 'crs_ai_for_teachers_27', 'crs_ai_cloud_deploy_28', 'crs_rag_documents_29', 'crs_ai_graphic_design_30', 'crs_computer_vision_31', 'crs_ai_marketing_32', 'crs_ai_job_seekers_33', 'crs_ai_security_34', 'crs_ai_evals_35', 'crs_nocode_automation_36', 'crs_ai_customer_service_37', 'crs_ai_hr_recruitment_38', 'crs_ai_finance_accounting_39', 'crs_voice_ai_agents_40', 'crs_open_models_41', 'crs_mcp_integration_42', 'crs_ai_product_management_43', 'crs_ai_sales_44', 'crs_ai_students_researchers_45', 'crs_ai_legal_46', 'crs_ai_healthcare_47', 'crs_ai_project_ops_48', 'crs_ai_ecommerce_49', 'crs_coding_agents_teams_50', 'crs_ai_web_apps_ts_51', 'crs_sql_beginners_52', 'crs_excel_sheets_53', 'crs_javascript_fundamentals_54', 'crs_virtual_assistant_55', 'crs_react_beginners_56', 'crs_cybersecurity_57', 'crs_git_github_58', 'crs_backend_basics_59', 'crs_python_data_analysis_60', 'crs_dashboards_61', 'crs_digital_marketing_62', 'crs_ux_design_63', 'crs_project_management_64', 'crs_business_communication_65', 'crs_mobile_apps_66', 'crs_excel_level2_67', 'crs_sql_level2_68', 'crs_javascript_level2_69', 'crs_react_level2_70', 'crs_cyber_level2_71', 'crs_freelancing_level2_72', 'crs_va_level2_73', 'crs_nocode_level2_74', 'crs_ai_business_advanced_75', 'crs_ai_cs_advanced_76', 'crs_ai_ecommerce_advanced_77', 'crs_ai_teachers_advanced_78', 'crs_ai_hr_advanced_79', 'crs_ai_job_seekers_advanced_80', 'crs_ai_marketing_advanced_81', 'crs_ai_pm_advanced_82', 'crs_ai_sales_advanced_83', 'crs_ai_students_advanced_84'];

/**
 * Courses with any saved copy older than its built-in version replaced by the
 * built-in one, and any course added later that the saved list lacks added at the end.
 */
export function withNewerBuiltInCourses(courses: Course[]): Course[] {
  const updated = courses.map((course) => {
    const builtIn = BUILT_IN_BY_ID[course.id];
    if (!builtIn) return course;
    if ((builtIn.content_version ?? 0) > (course.content_version ?? 0)) return builtIn;
    let result = course;
    // A saved copy made before the course had a final test gets the built-in one
    if (!result.final_exam_id && builtIn.final_exam_id) result = { ...result, final_exam_id: builtIn.final_exam_id };
    // The "$0 Upfront" claim was removed from the site (December 2026)
    if (/\$0 Upfront/i.test(result.sponsorship_note || '')) result = { ...result, sponsorship_note: builtIn.sponsorship_note };
    return result;
  });
  const missing = COURSES_ADDED_LATER.filter((id) => BUILT_IN_BY_ID[id] && !courses.some((c) => c.id === id));
  return missing.length ? [...updated, ...missing.map((id) => BUILT_IN_BY_ID[id])] : updated;
}

type LessonText = Pick<Lesson, 'summary' | 'implementation_tip'>;

const BUILT_IN_TEXT: Record<string, LessonText> = {};
for (const course of INITIAL_COURSES)
  for (const section of course.sections || [])
    for (const lesson of section.lessons || [])
      for (const l of [lesson, ...(lesson.sub_lessons || [])])
        if (l.summary || l.implementation_tip) {
          BUILT_IN_TEXT[l.id] = { summary: l.summary, implementation_tip: l.implementation_tip };
        }

function fillLesson(lesson: Lesson): Lesson {
  const builtIn = BUILT_IN_TEXT[lesson.id];
  let next = lesson;
  if (builtIn) {
    if (!lesson.summary && builtIn.summary) next = { ...next, summary: builtIn.summary };
    if (!lesson.implementation_tip && builtIn.implementation_tip) {
      next = { ...next, implementation_tip: builtIn.implementation_tip };
    }
  }
  if (lesson.sub_lessons?.length) next = { ...next, sub_lessons: lesson.sub_lessons.map(fillLesson) };
  return next;
}

/** Courses with missing lesson summaries and tips filled in from the built-in courses. */
export function withBuiltInLessonText(courses: Course[]): Course[] {
  return courses.map((course) => ({
    ...course,
    sections: (course.sections || []).map((section) => ({
      ...section,
      lessons: (section.lessons || []).map(fillLesson),
    })),
  }));
}
