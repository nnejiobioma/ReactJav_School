import type { AnswerKeyEntry } from './answerKeys';

/** Answers for the Git, GitHub and Teamwork quizzes. */
export const GIT_GITHUB_QUIZ_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "q_ggt_pre_1": {
    "correct_option_index": 0,
    "explanation": "Git is a version control system. Covered in Module 1."
  },
  "q_ggt_pre_2": {
    "correct_option_index": 3,
    "explanation": "Commits are the save points of Git. Covered in Module 1."
  },
  "q_ggt_pre_3": {
    "correct_option_index": 2,
    "explanation": "Covered in Modules 1 and 4."
  },
  "q_ggt_pre_4": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 3."
  },
  "q_ggt_pre_5": {
    "correct_option_index": 3,
    "explanation": "Covered in Module 3."
  },
  "q_ggt_pre_6": {
    "correct_option_index": 2,
    "explanation": "Covered in Module 5."
  },
  "q_ggt_pre_7": {
    "correct_option_index": 0,
    "explanation": "Covered in Modules 2 and 4."
  },
  "q_ggt_pre_8": {
    "correct_option_index": 1,
    "explanation": "Covered in Module 6."
  },
  "q_ggt_01": {
    "correct_option_index": 3,
    "explanation": "Version control records the history of changes."
  },
  "q_ggt_02": {
    "correct_option_index": 1,
    "explanation": "You’ll add GitHub in Module 4."
  },
  "q_ggt_03": {
    "correct_option_index": 2,
    "explanation": "Changes move from the working folder to the staging area."
  },
  "q_ggt_04": {
    "correct_option_index": 0,
    "explanation": "git status is always safe to run."
  },
  "q_ggt_05": {
    "correct_option_index": 3,
    "explanation": "The .git folder holds the whole history."
  },
  "q_ggt_06": {
    "correct_option_index": 3,
    "explanation": "Plus means added, minus means removed."
  },
  "q_ggt_07": {
    "correct_option_index": 0,
    "explanation": "Short, specific and imperative."
  },
  "q_ggt_08": {
    "correct_option_index": 2,
    "explanation": "Keep secrets and clutter out of the repository."
  },
  "q_ggt_09": {
    "correct_option_index": 3,
    "explanation": "It unstages without throwing away your edits."
  },
  "q_ggt_10": {
    "correct_option_index": 1,
    "explanation": "Revert keeps shared history consistent."
  },
  "q_ggt_11": {
    "correct_option_index": 0,
    "explanation": "main stays stable until the feature is merged."
  },
  "q_ggt_12": {
    "correct_option_index": 0,
    "explanation": "-c means create."
  },
  "q_ggt_13": {
    "correct_option_index": 1,
    "explanation": "Git just moves the branch label forward."
  },
  "q_ggt_14": {
    "correct_option_index": 3,
    "explanation": "HEAD means your current branch."
  },
  "q_ggt_15": {
    "correct_option_index": 2,
    "explanation": "It returns everything to how it was before the merge."
  },
  "q_ggt_16": {
    "correct_option_index": 3,
    "explanation": "Push sends; pull receives."
  },
  "q_ggt_17": {
    "correct_option_index": 1,
    "explanation": "Force pushing a shared branch can wipe out teammates’ work."
  },
  "q_ggt_18": {
    "correct_option_index": 2,
    "explanation": "GitHub doesn’t accept account passwords for Git operations."
  },
  "q_ggt_19": {
    "correct_option_index": 2,
    "explanation": "Clone also sets up origin automatically."
  },
  "q_ggt_20": {
    "correct_option_index": 0,
    "explanation": "Add a licence if you want others to reuse your code."
  },
  "q_ggt_21": {
    "correct_option_index": 0,
    "explanation": "main always stays working."
  },
  "q_ggt_22": {
    "correct_option_index": 1,
    "explanation": "Small pull requests get faster, better reviews."
  },
  "q_ggt_23": {
    "correct_option_index": 0,
    "explanation": "Specific, explains why and suggests a way forward."
  },
  "q_ggt_24": {
    "correct_option_index": 3,
    "explanation": "It connects the work to the issue."
  },
  "q_ggt_25": {
    "correct_option_index": 2,
    "explanation": "Forks let anyone propose changes."
  },
  "q_ggt_26": {
    "correct_option_index": 2,
    "explanation": "Workflows are YAML files in .github/workflows."
  },
  "q_ggt_27": {
    "correct_option_index": 0,
    "explanation": "Events trigger workflows."
  },
  "q_ggt_28": {
    "correct_option_index": 3,
    "explanation": "Never put secrets in workflow files."
  },
  "q_ggt_29": {
    "correct_option_index": 1,
    "explanation": "Sites needing a server need other hosting."
  },
  "q_ggt_30": {
    "correct_option_index": 3,
    "explanation": "You’re responsible for everything you commit."
  }
};

/** Answers for the Git, GitHub and Teamwork final test. */
export const GIT_GITHUB_CBT_ANSWER_KEY: Record<string, AnswerKeyEntry> = {
  "ggt_q_01": {
    "correct_option_index": 3,
    "explanation": "Git is the most widely used version control system."
  },
  "ggt_q_02": {
    "correct_option_index": 1,
    "explanation": "GitHub adds sharing and collaboration."
  },
  "ggt_q_03": {
    "correct_option_index": 2,
    "explanation": "Use your GitHub email or the noreply address."
  },
  "ggt_q_04": {
    "correct_option_index": 0,
    "explanation": "It creates the hidden .git folder."
  },
  "ggt_q_05": {
    "correct_option_index": 2,
    "explanation": "Changes move through them with git add and git commit."
  },
  "ggt_q_06": {
    "correct_option_index": 1,
    "explanation": "Each line shows a commit ID and message."
  },
  "ggt_q_07": {
    "correct_option_index": 3,
    "explanation": "Plain git diff shows unstaged changes."
  },
  "ggt_q_08": {
    "correct_option_index": 3,
    "explanation": "Short, specific and imperative."
  },
  "ggt_q_09": {
    "correct_option_index": 0,
    "explanation": "List files and folders Git should ignore."
  },
  "ggt_q_10": {
    "correct_option_index": 1,
    "explanation": "The key stays in history; revoking it is what protects you."
  },
  "ggt_q_11": {
    "correct_option_index": 3,
    "explanation": "Those edits can’t be recovered, because they were never committed."
  },
  "ggt_q_12": {
    "correct_option_index": 3,
    "explanation": "Amend replaces the commit with a new one."
  },
  "ggt_q_13": {
    "correct_option_index": 2,
    "explanation": "Revert keeps shared history consistent."
  },
  "ggt_q_14": {
    "correct_option_index": 2,
    "explanation": "Branches are cheap and quick to create."
  },
  "ggt_q_15": {
    "correct_option_index": 0,
    "explanation": "Older tutorials use git checkout -b."
  },
  "ggt_q_16": {
    "correct_option_index": 1,
    "explanation": "A fast-forward only happens when main hasn’t changed."
  },
  "ggt_q_17": {
    "correct_option_index": 2,
    "explanation": "Git needs a person to choose the result."
  },
  "ggt_q_18": {
    "correct_option_index": 0,
    "explanation": "Staging marks the conflict as resolved."
  },
  "ggt_q_19": {
    "correct_option_index": 1,
    "explanation": "git remote -v lists remotes."
  },
  "ggt_q_20": {
    "correct_option_index": 0,
    "explanation": "git fetch downloads without merging."
  },
  "ggt_q_21": {
    "correct_option_index": 1,
    "explanation": "Don’t force push shared branches."
  },
  "ggt_q_22": {
    "correct_option_index": 3,
    "explanation": "Clone also sets up origin."
  },
  "ggt_q_23": {
    "correct_option_index": 1,
    "explanation": "Without one, others have no permission to reuse it."
  },
  "ggt_q_24": {
    "correct_option_index": 2,
    "explanation": "It’s the heart of the GitHub flow."
  },
  "ggt_q_25": {
    "correct_option_index": 2,
    "explanation": "Be kind and specific."
  },
  "ggt_q_26": {
    "correct_option_index": 0,
    "explanation": "It keeps main’s history tidy."
  },
  "ggt_q_27": {
    "correct_option_index": 3,
    "explanation": "Read CONTRIBUTING.md first."
  },
  "ggt_q_28": {
    "correct_option_index": 0,
    "explanation": "It can also block force pushes."
  },
  "ggt_q_29": {
    "correct_option_index": 0,
    "explanation": "Events such as push trigger them."
  },
  "ggt_q_30": {
    "correct_option_index": 3,
    "explanation": "You’re responsible for everything you commit."
  }
};
