// Canonical website route, evidence, content and asset registry.
export const content = {
  "routes": [
    {
      "path": "/",
      "phase": "P02",
      "template": "home",
      "disposition": "P02 replace Home",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "CAP-01",
        "CAP-02",
        "CAP-03",
        "CAP-04",
        "CAP-05",
        "CAP-08"
      ],
      "title": "Know what’s on your plate",
      "heading": "Know what’s on your plate.",
      "description": "A more considered way to record food, understand your daily nutrition and keep familiar meals close.",
      "eyebrow": "NUTRITION, MADE CLEARER",
      "heroAsset": "CAP-01",
      "claims": [
        "CL-01:ios",
        "CL-03:ios",
        "CL-04:ios"
      ],
      "evidenceStates": {
        "CL-01:ios": "source-only",
        "CL-03:ios": "source-only",
        "CL-04:ios": "source-only"
      },
      "sections": [
        {
          "heading": "From search to a saved meal.",
          "paragraphs": [
            "Find a food, review its portion and add it to the meal you choose. Follow one synthetic cooked-rice entry through the illustrated iOS flow."
          ],
          "style": "reel",
          "assets": [
            "CAP-02",
            "CAP-03",
            "CAP-04"
          ],
          "steps": [
            {
              "label": "01 · Search",
              "copy": "All, Recents and Favorites use the same query."
            },
            {
              "label": "02 · Confirm Food",
              "copy": "Review 150 g, one serving, and Lunch."
            },
            {
              "label": "03 · Saved Logs",
              "copy": "The same 195 kcal sample is now part of Lunch."
            }
          ],
          "links": [
            {
              "path": "/features/food-logging",
              "label": "Food Logging"
            }
          ]
        },
        {
          "heading": "Make sense of your day.",
          "paragraphs": [
            "Calories and macros tell a clearer story when you can see the context of your goals and the data you actually recorded. Unknown nutrient values are not zero."
          ],
          "style": "split",
          "tone": "insights",
          "assets": [
            "CAP-05"
          ],
          "links": [
            {
              "path": "/features/nutrition-insights",
              "label": "Nutrition & Insights"
            }
          ]
        },
        {
          "heading": "Keep the foods you come back to.",
          "paragraphs": [
            "Organize personal Ingredients, Dishes and Meals. A small library makes a familiar meal easier to revisit without rebuilding the same details."
          ],
          "style": "split",
          "tone": "library",
          "assets": [
            "CAP-08"
          ],
          "links": [
            {
              "path": "/features/food-library",
              "label": "Food Library & Recipes"
            }
          ]
        },
        {
          "heading": "Auto-Log",
          "paragraphs": [
            "Auto-Log is planned for Release 1. Setup and availability details will be shared once verified."
          ],
          "style": "callout",
          "tone": "logging",
          "links": [
            {
              "path": "/features/auto-log",
              "label": "Auto-Log"
            }
          ]
        },
        {
          "heading": "Connect what matters.",
          "paragraphs": [
            "Apple Health on iOS and Health Connect on Android are planned for Release 1. The platform-specific details will be shared after verification."
          ],
          "style": "platforms",
          "links": [
            {
              "path": "/integrations/apple-health",
              "label": "Apple Health"
            },
            {
              "path": "/integrations/health-connect",
              "label": "Health Connect"
            }
          ]
        },
        {
          "heading": "Learn at your own pace.",
          "paragraphs": [
            "Practical articles on energy, targets and everyday food logging, alongside help for using fitmacros."
          ],
          "style": "discover",
          "links": []
        }
      ]
    },
    {
      "path": "/features",
      "phase": "P03",
      "template": "hub",
      "disposition": "P03 replace hub",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Explore fitmacros features",
      "heading": "A little more clarity in every meal.",
      "description": "Four parts of a repeatable nutrition routine, from recording what you ate to reviewing the bigger picture.",
      "eyebrow": "THE PRODUCT",
      "claims": [
        "CL-01:ios",
        "CL-03:ios",
        "CL-04:ios"
      ],
      "evidenceStates": {
        "CL-01:ios": "source-only",
        "CL-03:ios": "source-only",
        "CL-04:ios": "source-only"
      },
      "sections": [
        {
          "heading": "Food Logging",
          "paragraphs": [
            "Search, confirm and record a portion. Keep the entry tied to the day and meal it belongs to."
          ],
          "style": "feature-panel",
          "tone": "logging",
          "assets": [
            "CAP-02"
          ],
          "links": [
            {
              "path": "/features/food-logging",
              "label": "Food Logging"
            }
          ]
        },
        {
          "heading": "Auto-Log",
          "paragraphs": [
            "Planned for Release 1. Setup and availability details will be shared once verified."
          ],
          "style": "feature-panel",
          "tone": "logging",
          "assets": [
            "ART-AUTO"
          ],
          "links": [
            {
              "path": "/features/auto-log",
              "label": "Auto-Log"
            }
          ]
        },
        {
          "heading": "Nutrition & Insights",
          "paragraphs": [
            "Review the values you recorded, compare them with your targets and see the context of your week."
          ],
          "style": "feature-panel",
          "tone": "insights",
          "assets": [
            "CAP-05"
          ],
          "links": [
            {
              "path": "/features/nutrition-insights",
              "label": "Nutrition & Insights"
            }
          ]
        },
        {
          "heading": "Food Library & Recipes",
          "paragraphs": [
            "Keep personal Ingredients, Dishes and Meals organized, with portions and source information in context."
          ],
          "style": "feature-panel",
          "tone": "library",
          "assets": [
            "CAP-09"
          ],
          "links": [
            {
              "path": "/features/food-library",
              "label": "Food Library & Recipes"
            }
          ]
        },
        {
          "heading": "Need help getting started?",
          "paragraphs": [
            "Browse the available source-checked support topics."
          ],
          "links": [
            {
              "path": "/support/getting-started",
              "label": "Log your first meal"
            },
            {
              "path": "/contact",
              "label": "Contact"
            }
          ]
        }
      ]
    },
    {
      "path": "/pricing",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain/revalidate",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Pricing & availability",
      "heading": "Pricing & availability",
      "description": "Release 1 pricing, tiers, regions and store availability have not been announced.",
      "eyebrow": "FITMACROS",
      "sections": [
        {
          "heading": "Details will be shared when verified.",
          "paragraphs": [
            "The website does not offer a purchase, subscription or download. Existing production web offers are not evidence of pricing for the new native release."
          ]
        },
        {
          "heading": "Explore what is planned.",
          "paragraphs": [
            "Read the current product scope and source-based previews."
          ],
          "links": [
            {
              "path": "/features",
              "label": "Features"
            },
            {
              "path": "/support",
              "label": "Support Center"
            }
          ]
        }
      ],
      "claims": [
        "CL-09:ios",
        "CL-09:android"
      ],
      "evidenceStates": {
        "CL-09:ios": "planned",
        "CL-09:android": "planned"
      }
    },
    {
      "path": "/about",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain/revalidate",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "About fitmacros",
      "heading": "About fitmacros",
      "description": "Nutrition tracking should work for you, not become a second job.",
      "eyebrow": "FITMACROS",
      "sections": [
        {
          "heading": "Why fitmacros exists",
          "paragraphs": [
            "The product is built around a simpler daily workflow: record familiar meals, keep useful details accessible and review nutrition in context."
          ]
        },
        {
          "heading": "Our approach",
          "paragraphs": [
            "The product philosophy emphasizes macro clarity, repeatability and practical information. This site illustrates the current Lab source and clearly separates planned capabilities from verified release behavior."
          ]
        },
        {
          "heading": "Understand the experience",
          "paragraphs": [
            "Explore the product and its approach to nutrition information."
          ],
          "links": [
            {
              "path": "/features",
              "label": "Features"
            },
            {
              "path": "/methodology",
              "label": "Methodology"
            }
          ]
        }
      ]
    },
    {
      "path": "/methodology",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain/revalidate",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Methodology",
      "heading": "How fitmacros turns tracking data into guidance.",
      "description": "A transparent overview of the product principles behind estimates, targets, historical context, logging reliability, weight trends, and guarded adaptive guidance.",
      "eyebrow": "Methodology",
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "fitmacros separates a starting estimate from the evidence that accumulates after you begin tracking. A calculator can suggest a reasonable plan, but the app should not pretend that one formula knows your real-world energy expenditure, adherence, or response from day one.",
            "The methodology below describes the current product approach at a useful public level. It explains the reasoning boundaries that shape guidance without presenting product heuristics as medical rules or exposing implementation details that are not necessary for a user to understand the decision process."
          ]
        },
        {
          "heading": "1. Start with a transparent physiology estimate",
          "paragraphs": [
            "fitmacros uses the Mifflin-St Jeor equation to estimate resting energy needs from body weight, height, age, and sex, then applies the selected activity level to create a starting TDEE estimate. That number is an estimate, not a measurement of your personal metabolism.",
            "Predictive equations are useful because they give a consistent starting point when direct calorimetry is unavailable. They also have individual error. For that reason, fitmacros treats formula TDEE as the baseline that can be interpreted alongside later tracking evidence rather than as a permanent truth."
          ]
        },
        {
          "heading": "2. Keep recommended targets separate from the active plan",
          "paragraphs": [
            "The engine can compute a recommended calorie and macro target from the current profile, but the target you actively chose remains a separate object. A manual target is not silently replaced simply because the engine would recommend something different.",
            "That separation matters because a recommendation and a decision are not the same thing. fitmacros can flag that a target may deserve review, explain why, and show evidence, while still preserving the user-owned active plan until the user explicitly changes it."
          ]
        },
        {
          "heading": "3. Judge past days using the context that existed on those days",
          "paragraphs": [
            "When daily logs have historical target and physiology snapshots, fitmacros uses those snapshots when reviewing old days. A day logged against a 2,100-calorie target should not suddenly look over or under target because today's target later changed to 1,900 or 2,300 calories.",
            "If historical context is unavailable, the engine can fall back to the current active target, but that fallback is less trustworthy. The product therefore tracks context coverage so the confidence of a historical interpretation can reflect whether the original target context is actually known."
          ]
        },
        {
          "heading": "4. Logging completeness changes confidence before it changes the conclusion",
          "paragraphs": [
            "fitmacros distinguishes the quality of a plan from the completeness of the execution data. Missing food logs do not prove that somebody overate, ate less than planned, or failed the plan. They mean the system has less evidence about what happened.",
            "For analysis that depends on actual intake, the engine first checks whether enough days are logged and whether the available data can support a reliable comparison. Weak coverage should reduce confidence or block a stronger conclusion rather than being converted into a negative adherence judgment."
          ]
        },
        {
          "heading": "5. Weight trends need time and distributed observations",
          "paragraphs": [
            "Daily scale weight can move for reasons that are not the same as a change in body fat. fitmacros therefore treats a single weigh-in, or a few closely grouped weigh-ins, as weak evidence for changing a calorie plan.",
            "Trend interpretation is stronger when weight observations are distributed across a meaningful window and can be compared with reasonably complete intake data. Short windows, sparse weigh-ins, abrupt target changes, and noisy measurements all reduce how strongly the product should interpret the result."
          ]
        },
        {
          "heading": "6. Observed TDEE is guarded evidence, not an automatic replacement",
          "paragraphs": [
            "Observed TDEE is an estimate derived from logged intake and the direction of body-weight change over time. It can be useful because it incorporates real tracking evidence that a formula does not have, but it is also vulnerable to missing logs, noisy weights, changing targets, and the simplifying assumptions required by any energy-balance estimate.",
            "fitmacros therefore requires a mature evidence window before an observed estimate becomes available, checks data quality and plausibility, and rejects estimates that do not pass those guardrails. When evidence is weak, formula TDEE remains the safer baseline. Even when observed TDEE is usable, it can inform recommendations but cannot change a user target by itself."
          ]
        },
        {
          "heading": "7. Diagnose plan versus execution before recommending a change",
          "paragraphs": [
            "A target can be reasonable while execution is inconsistent, and execution can be consistent while the target itself deserves review. fitmacros tries to keep those cases separate because solving the wrong problem creates churn: lowering calories does not fix incomplete logging, and asking for more discipline does not fix a clearly misaligned plan.",
            "The product therefore combines target alignment, logging reliability, adherence patterns, historical context, and trend maturity before stronger guidance is surfaced. The goal is not to make every fluctuation actionable. It is to make the reason for holding, reviewing, or changing a plan easier to understand."
          ]
        },
        {
          "heading": "8. Recommendations remain advisory",
          "paragraphs": [
            "fitmacros is designed to explain what the evidence suggests and what uncertainty remains. It does not automatically overwrite manual targets, silently convert a recommendation into a new plan, or treat an observed metric as sufficient reason for an automatic calorie change.",
            "Public methodology and in-product guidance are educational product features, not clinical care. Users with medical conditions, pregnancy, eating-disorder concerns, medication-related nutrition needs, or other situations requiring individualized health advice should use an appropriately qualified health professional rather than relying on app guidance alone."
          ]
        },
        {
          "heading": "Related articles",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/what-observed-tdee-means-and-when-you-should-not-trust-it-yet",
              "label": "What observed TDEE means — and when you should not trust it yet"
            },
            {
              "path": "/articles/why-historical-targets-matter-when-reviewing-old-food-logs",
              "label": "Why historical targets matter when reviewing old food logs"
            },
            {
              "path": "/articles/why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
              "label": "Why incomplete food logging should lower confidence, not count as failed adherence"
            },
            {
              "path": "/articles/a-30-day-macro-review-what-to-look-at-before-changing-your-plan",
              "label": "A 30-day macro review: what to look at before changing your plan"
            }
          ]
        }
      ],
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "methodology": {
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "mifflin-1990-ree-equation",
            "title": "A new predictive equation for resting energy expenditure in healthy individuals",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "1990",
            "url": "https://pubmed.ncbi.nlm.nih.gov/2305711/",
            "supports": "Derivation of the Mifflin-St Jeor resting energy expenditure equation used as the fitmacros starting estimate."
          },
          {
            "id": "frankenfield-2005-rmr-equations",
            "title": "Comparison of predictive equations for resting metabolic rate in healthy nonobese and obese adults: a systematic review",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2005",
            "url": "https://pubmed.ncbi.nlm.nih.gov/15883556/",
            "supports": "Evidence that predictive resting-metabolic-rate equations are estimates with individual error, including comparative performance of Mifflin-St Jeor."
          },
          {
            "id": "hall-2012-energy-balance",
            "title": "Energy balance and its components: implications for body weight regulation",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "2012",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
            "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
          },
          {
            "id": "hall-guo-2017-body-weight-regulation",
            "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
            "publisher": "Gastroenterology",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
            "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
          },
          {
            "id": "burke-2011-self-monitoring-review",
            "title": "Self-monitoring in weight loss: a systematic review of the literature",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2011",
            "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
            "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
          }
        ]
      }
    },
    {
      "path": "/contact",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain routing-only; external handoff requires verification",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Contact fitmacros",
      "heading": "Contact fitmacros",
      "description": "Find the right path for help, account questions, billing or company inquiries.",
      "eyebrow": "FITMACROS",
      "sections": [
        {
          "heading": "Product help",
          "paragraphs": [
            "Start with the Support Center and troubleshooting when you need help with a task."
          ],
          "links": [
            {
              "path": "/support",
              "label": "Support Center"
            },
            {
              "path": "/troubleshooting",
              "label": "Troubleshooting"
            }
          ]
        },
        {
          "heading": "Account, billing, business and partnerships",
          "paragraphs": [
            "The existing production Contact service is separate from this Lab website. No message or form is collected here."
          ],
          "links": [
            {
              "path": "https://fitmacros.app/contact",
              "label": "Open the existing fitmacros Contact service",
              "external": true
            }
          ]
        }
      ],
      "reviewOnlyExternalHandoff": true
    },
    {
      "path": "/support",
      "phase": "P06",
      "template": "hub",
      "disposition": "P06 replace hub",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Support Center",
      "heading": "Find an answer.",
      "description": "Practical, source-checked help for recording food, reviewing portions and using your personal library.",
      "eyebrow": "HELP & SUPPORT",
      "sections": [
        {
          "heading": "Browse help by task.",
          "paragraphs": [
            "Guides currently describe the pinned iOS Lab source. Shipping instructions and additional platforms will be confirmed before public release."
          ]
        },
        {
          "heading": "More help",
          "paragraphs": [
            "The website does not collect support requests or health data."
          ],
          "links": [
            {
              "path": "/contact",
              "label": "Contact fitmacros"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles",
      "phase": "P05",
      "template": "hub",
      "disposition": "P05 retain listing",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Articles",
      "heading": "Understand the numbers.",
      "description": "Evidence-informed reading about energy needs, protein, food logging and the patterns that shape everyday nutrition.",
      "eyebrow": "FIELD NOTES · NUTRITION",
      "sections": [
        {
          "heading": "The methodology behind the reading",
          "paragraphs": [
            "Articles are educational, not medical advice. Learn how the existing fitmacros methodology treats estimates, uncertainty and review."
          ],
          "links": [
            {
              "path": "/methodology",
              "label": "Read the methodology"
            }
          ]
        }
      ]
    },
    {
      "path": "/roadmap",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain/revalidate",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Roadmap",
      "heading": "Roadmap",
      "description": "Release scope and verification status, without promised dates or inferred availability.",
      "eyebrow": "FITMACROS",
      "sections": [
        {
          "heading": "In the current Lab source",
          "paragraphs": [
            "Food Logging, Nutrition & Insights and Food Library & Recipes have source-based illustrations on this website. They are not evidence of a completed native release."
          ],
          "links": [
            {
              "path": "/features",
              "label": "Explore features"
            }
          ]
        },
        {
          "heading": "Planned for Release 1",
          "paragraphs": [
            "Auto-Log, Apple Health and Health Connect are planned. Setup, compatibility and availability require verification."
          ],
          "links": [
            {
              "path": "/features/auto-log",
              "label": "Auto-Log"
            },
            {
              "path": "/integrations",
              "label": "Integrations"
            }
          ]
        },
        {
          "heading": "What comes next",
          "paragraphs": [
            "Release information will be shared after the relevant product and availability checks. This page does not promise dates or a shipping schedule."
          ]
        }
      ]
    },
    {
      "path": "/careers",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain/revalidate",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Careers",
      "heading": "Careers",
      "description": "fitmacros values careful engineering, thoughtful design and useful product work.",
      "eyebrow": "FITMACROS",
      "sections": [
        {
          "heading": "Current openings",
          "paragraphs": [
            "No verified openings are listed on this website."
          ]
        },
        {
          "heading": "Company information",
          "paragraphs": [
            "Learn about the product philosophy and direction."
          ],
          "links": [
            {
              "path": "/about",
              "label": "About fitmacros"
            },
            {
              "path": "/roadmap",
              "label": "Roadmap"
            }
          ]
        }
      ]
    },
    {
      "path": "/terms",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain/revalidate",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Terms of Service",
      "heading": "Terms of Service",
      "description": "The existing fitmacros terms of service, retained for review of the rebuilt website.",
      "eyebrow": "LEGAL · EXISTING SERVICE POLICY",
      "legalSourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "sections": [
        {
          "heading": "Scope of this protected review",
          "paragraphs": [
            "The original fitmacros web-service policy below is carried forward from the existing public website for review. It describes the existing service, not new features or data collection on this Lab website. This static review site does not offer sign-in, account deletion, payment or analytics. Final legal scope and native-release applicability remain subject to review."
          ]
        },
        {
          "heading": "Acceptance and scope",
          "paragraphs": [
            "These Terms of Service constitute a legally binding agreement between you and fitmacros governing your access to and use of the fitmacros service, including all associated websites, applications, APIs, and related product surfaces. By accessing or using fitmacros in any capacity, you acknowledge that you have read, understood, and agree to be bound by these terms in their entirety. If you do not agree to these terms, you must discontinue use of the service immediately. These terms apply to all users of fitmacros, whether accessing the service through a free account, a premium subscription, or as an unauthenticated visitor to any public-facing pages."
          ]
        },
        {
          "heading": "Eligibility and account responsibility",
          "paragraphs": [
            "You must be at least 16 years of age to create an account or use fitmacros. By creating an account, you represent and warrant that you meet this age requirement and that all registration information you provide is accurate, current, and complete. You are solely responsible for maintaining the confidentiality of your account credentials, for all activities that occur under your account, and for promptly notifying fitmacros of any unauthorized use. You must not create accounts under false identities, impersonate another person, or use the service in any manner that is deceptive, fraudulent, or misleading. fitmacros reserves the right to suspend or terminate accounts that violate these requirements."
          ]
        },
        {
          "heading": "Description of the service",
          "paragraphs": [
            "fitmacros is a macro-tracking and nutrition planning product designed to help users log meals, track calorie and macronutrient intake, save reusable meal templates, review dietary history and adherence patterns, and access planning and insight tools. The service may include features such as daily dashboards, meal logging, template management, history and trend review, projection simulators, premium planning capabilities, support documentation, and other related product functionality. fitmacros reserves the right to modify, update, expand, or discontinue any feature or aspect of the service at any time, with or without prior notice, as part of the normal product development lifecycle."
          ]
        },
        {
          "heading": "User conduct and acceptable use",
          "paragraphs": [
            "You agree to use fitmacros only for its intended purpose and in compliance with all applicable laws, regulations, and these terms. You must not engage in any activity that could harm, disable, overburden, or impair the service or interfere with any other party's use of fitmacros."
          ],
          "bullets": [
            "Do not attempt to gain unauthorized access to any part of the service, other user accounts, or any systems or networks connected to fitmacros",
            "Do not use automated scripts, bots, crawlers, or other automated tools to access or interact with fitmacros without express written permission",
            "Do not upload, transmit, or distribute any content that is unlawful, abusive, threatening, defamatory, obscene, or otherwise objectionable",
            "Do not attempt to reverse-engineer, decompile, or disassemble any part of the fitmacros software or infrastructure",
            "Do not circumvent, disable, or interfere with any security features, authentication mechanisms, or access controls",
            "Do not use the service for any commercial purpose not expressly authorized by fitmacros",
            "Do not intentionally abuse support channels, submit fraudulent reports, or engage in behavior that wastes operational resources"
          ]
        },
        {
          "heading": "User content and data ownership",
          "paragraphs": [
            "You retain ownership of the content and data you submit to fitmacros, including nutrition entries, meal templates, profile information, targets, and any other user-generated data. By submitting content to fitmacros, you grant fitmacros a limited, non-exclusive, worldwide license to use, store, process, and display that content solely for the purpose of providing and improving the service. You are responsible for ensuring that content you submit does not infringe on the intellectual property rights or other rights of any third party, and that it is lawful, accurate, and appropriate for your intended use. fitmacros does not claim ownership of your data and will not sell your personal content to third parties."
          ]
        },
        {
          "heading": "Premium subscriptions, billing, and refunds",
          "paragraphs": [
            "Certain features and capabilities within fitmacros require an active premium subscription. Premium subscriptions are billed on a recurring basis (monthly or annually, depending on the plan selected) through authorized third-party payment processors. By subscribing to a premium plan, you authorize fitmacros and its payment processor to charge the applicable subscription fee to your designated payment method at the start of each billing cycle. Subscription renewals occur automatically unless cancelled before the start of the next billing cycle. Cancellation stops future charges but does not retroactively refund the current billing period. Refund requests are handled on a case-by-case basis and should be directed to the fitmacros support team via the Contact page. fitmacros reserves the right to modify subscription pricing, features included in each tier, and billing terms. Material pricing changes will be communicated to affected subscribers before taking effect."
          ]
        },
        {
          "heading": "Free plan and feature availability",
          "paragraphs": [
            "fitmacros provides a free tier that includes core product functionality. The free plan is not a time-limited trial — it is intended to be a permanent, genuinely usable product experience. However, fitmacros reserves the right to adjust the scope, features, and limitations of the free tier as the product evolves. Certain features, such as advanced planning tools, extended history access, and additional workflow capabilities, may be restricted to premium subscribers. Feature availability across plans may change as the product matures."
          ]
        },
        {
          "heading": "Intellectual property",
          "paragraphs": [
            "All intellectual property rights in the fitmacros service, including but not limited to software, design, branding, trademarks, documentation, and content created by fitmacros, are and remain the exclusive property of fitmacros and its licensors. These terms do not grant you any right, title, or interest in or to any fitmacros intellectual property except for the limited right to access and use the service as expressly permitted by these terms. You must not reproduce, distribute, modify, create derivative works from, or publicly display any fitmacros intellectual property without prior written authorization."
          ]
        },
        {
          "heading": "Service availability and maintenance",
          "paragraphs": [
            "fitmacros strives to maintain reliable and consistent service availability. However, the service is provided on an \"as available\" basis, and fitmacros does not guarantee uninterrupted, error-free, or continuous access at all times. Planned maintenance, infrastructure updates, security patches, emergency fixes, and unforeseen technical issues may temporarily affect availability. fitmacros will make reasonable efforts to communicate planned downtime in advance through the Status page when practical. fitmacros shall not be liable for any losses, damages, or inconvenience arising from service interruptions or unavailability."
          ]
        },
        {
          "heading": "Health, nutrition, and medical disclaimer",
          "paragraphs": [
            "fitmacros is an informational and organizational tool designed to assist with macro and nutrition tracking. It does not provide medical advice, clinical nutrition counseling, dietary prescriptions, diagnosis, or treatment recommendations of any kind. The calorie and macronutrient calculations, projections, insights, and suggestions provided by fitmacros are estimates based on user-supplied inputs and generalized formulas — they should not be treated as clinically validated or individually prescribed guidance. You should consult with a qualified healthcare professional, registered dietitian, or licensed nutritionist before making significant changes to your diet, exercise routine, or health management approach. fitmacros expressly disclaims any liability for health outcomes resulting from reliance on information provided through the service."
          ]
        },
        {
          "heading": "Limitation of liability",
          "paragraphs": [
            "To the maximum extent permitted by applicable law, fitmacros and its officers, directors, employees, agents, and affiliates shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising out of or related to your use of or inability to use the service, including but not limited to loss of data, loss of revenue, loss of goodwill, or any other intangible losses, regardless of whether such damages were foreseeable or whether fitmacros has been advised of the possibility of such damages. In no event shall the total aggregate liability of fitmacros exceed the amount you have paid to fitmacros in the twelve (12) months immediately preceding the event giving rise to the claim."
          ]
        },
        {
          "heading": "Indemnification",
          "paragraphs": [
            "You agree to indemnify, defend, and hold harmless fitmacros and its officers, directors, employees, and agents from and against any and all claims, damages, losses, liabilities, costs, and expenses (including reasonable legal fees) arising out of or relating to your use of the service, your violation of these terms, your violation of any applicable law or regulation, or your infringement of any intellectual property or other right of any third party."
          ]
        },
        {
          "heading": "Account termination and suspension",
          "paragraphs": [
            "fitmacros reserves the right to suspend or terminate your account at any time, with or without cause and with or without notice, if fitmacros reasonably believes that you have violated these terms, engaged in fraudulent or abusive behavior, or posed a risk to the security or integrity of the service. You may delete your own account at any time through the Delete Account feature. Upon account termination or deletion, your right to access the service ceases immediately, and fitmacros may delete your data in accordance with its data retention and privacy policies."
          ]
        },
        {
          "heading": "Modifications to these terms",
          "paragraphs": [
            "fitmacros reserves the right to modify these Terms of Service at any time. When material changes are made, fitmacros will update the effective date and make the revised terms available through the public website. Your continued use of the service after any such modification constitutes your acceptance of the revised terms. If you do not agree with the updated terms, you should discontinue use of the service and, if applicable, delete your account. It is your responsibility to review these terms periodically for changes."
          ]
        },
        {
          "heading": "Governing law and dispute resolution",
          "paragraphs": [
            "These terms shall be governed by and construed in accordance with applicable laws, without regard to conflict of law principles. Any disputes arising out of or relating to these terms or the use of fitmacros shall be resolved through good-faith negotiation between the parties. If a dispute cannot be resolved through negotiation, either party may pursue resolution through the appropriate legal channels in the jurisdiction applicable to fitmacros."
          ]
        },
        {
          "heading": "Severability and entire agreement",
          "paragraphs": [
            "If any provision of these terms is found to be invalid, illegal, or unenforceable by a court of competent jurisdiction, the remaining provisions shall continue in full force and effect. These Terms of Service, together with the Privacy Policy and any other policies referenced herein, constitute the entire agreement between you and fitmacros with respect to the use of the service and supersede all prior or contemporaneous agreements, representations, warranties, and understandings relating to the subject matter."
          ]
        }
      ]
    },
    {
      "path": "/privacy",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain/revalidate",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Privacy Policy",
      "heading": "Privacy Policy",
      "description": "The existing fitmacros privacy policy, retained for review of the rebuilt website.",
      "eyebrow": "LEGAL · EXISTING SERVICE POLICY",
      "legalSourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "sections": [
        {
          "heading": "Scope of this protected review",
          "paragraphs": [
            "The original fitmacros web-service policy below is carried forward from the existing public website for review. It describes the existing service, not new features or data collection on this Lab website. This static review site does not offer sign-in, account deletion, payment or analytics. Final legal scope and native-release applicability remain subject to review."
          ]
        },
        {
          "heading": "Information we collect",
          "paragraphs": [
            "fitmacros collects information that is necessary to provide, maintain, and improve the service. The types of information collected depend on how you interact with the product and whether you create an account."
          ],
          "bullets": [
            "Account information: When you sign in using Google authentication, fitmacros receives your name, email address, and profile identifier from your Google account. This information is used to create and maintain your fitmacros account.",
            "Product data: Information you enter while using fitmacros, including nutrition targets, daily meal logs, food entries, saved meal templates, custom foods, profile settings, onboarding preferences, and any other data generated through normal product use.",
            "Usage and interaction data: Information about how you interact with the service, such as pages visited, features used, session duration, navigation patterns, and general product interaction metrics — collected only when analytics consent is granted.",
            "Advertising consent and delivery data: If you explicitly allow marketing cookies, fitmacros may process limited ad-delivery signals such as page context, device/browser information, consent status, and sponsored placement eligibility for display advertising. These signals are not used to give advertisers direct access to your meal logs, saved templates, or account records.",
            "Device and technical data: Browser type, operating system, screen resolution, language preference, and similar technical information that helps ensure the product renders and functions correctly across different environments.",
            "Support and communication data: Information you provide when contacting support, submitting feedback, or using any communication channel associated with fitmacros, including the content of your messages and any attachments."
          ]
        },
        {
          "heading": "How we use your information",
          "paragraphs": [
            "fitmacros uses collected information for the following purposes, all of which are directly related to providing and improving the service:"
          ],
          "bullets": [
            "Operating the service: Authenticating your identity, maintaining your session, syncing your data across devices, and ensuring the product functions as intended.",
            "Delivering product functionality: Storing your meal logs, templates, targets, and preferences so the macro-tracking workflow remains accurate and persistent across sessions.",
            "Billing and subscription management: Processing premium subscription payments, managing entitlement state, handling upgrade and downgrade transitions, and facilitating refund requests through authorized payment processors.",
            "Product improvement: Understanding how features are used in aggregate to prioritize development, identify friction points, and improve the overall product experience — only with analytics consent.",
            "Customer support: Responding to your inquiries, resolving issues, and providing assistance related to your account or the service.",
            "Security and integrity: Detecting and preventing fraud, abuse, unauthorized access, and other activities that could compromise the security or integrity of the service."
          ]
        },
        {
          "heading": "Legal basis for processing",
          "paragraphs": [
            "fitmacros processes your personal data on the following legal grounds: contractual necessity (to provide the service you have signed up for), legitimate interest (to maintain security, prevent abuse, and improve the product), consent (for optional analytics and marketing-related processing), and legal obligation (to comply with applicable laws and regulations). Where processing is based on consent, you may withdraw that consent at any time through the Cookie Preferences page without affecting the lawfulness of processing carried out before withdrawal."
          ]
        },
        {
          "heading": "Cookies, browser storage, and tracking technologies",
          "paragraphs": [
            "fitmacros uses cookies and browser storage technologies to maintain essential product functionality. A detailed explanation of each category is available on the Cookie Policy page."
          ],
          "bullets": [
            "Essential cookies and storage: Required for authentication, session management, routing, theme preferences, consent records, and core product operation. These cannot be disabled without breaking basic functionality.",
            "Analytics cookies: Used to collect aggregated usage metrics when you have explicitly opted in. Analytics data helps fitmacros understand product usage patterns at a high level. Analytics cookies are off by default.",
            "Marketing cookies and advertising technologies: Used only if you explicitly opt in. fitmacros keeps these disabled by default and blocks sponsored placements until that consent exists. When enabled for eligible free web users, Google AdSense and other advertising partners may use cookies or similar technologies to deliver, measure, and limit display ads, including personalized ads where allowed by your choices and applicable law."
          ]
        },
        {
          "heading": "Data sharing and third-party services",
          "paragraphs": [
            "fitmacros does not sell your personal data to third parties. fitmacros does not share your data with advertisers or data brokers. However, fitmacros relies on certain third-party service providers to operate the service, and limited data may be shared with these providers as necessary:"
          ],
          "bullets": [
            "Authentication providers: Google Sign-In processes your authentication credentials to verify your identity and grant access to your account.",
            "Hosting and infrastructure: Cloud hosting providers store and process your data as part of delivering the service. These providers are selected for their security practices and compliance standards.",
            "Payment processors: If you subscribe to a premium plan, your payment information is processed by authorized third-party payment processors. fitmacros does not store complete payment card details.",
            "Analytics services: If you have opted in to analytics, aggregated usage data may be processed by analytics service providers to help fitmacros understand product usage patterns.",
            "Advertising services: If you have opted in to marketing cookies and you are eligible for ads, Google AdSense or similar display-ad providers may process limited ad-delivery data to show, measure, personalize, and protect sponsored placements. Advertisers do not receive direct access to your account records, meal logs, saved templates, health-related product data, or premium billing records from fitmacros.",
            "Email and communication services: Transactional emails, support responses, public Contact submissions, and authenticated Feedback submissions may be delivered through third-party email infrastructure.",
            "Security and anti-abuse services: Public submission routes may rely on bot-protection providers to validate that Contact and Feedback traffic is legitimate before the request is accepted."
          ]
        },
        {
          "heading": "Data retention",
          "paragraphs": [
            "fitmacros retains your personal data for as long as your account remains active and as reasonably necessary to provide the service. If you delete your account, fitmacros will initiate deletion of your personal data in accordance with the deletion method you selected (immediate or after a 7-day grace period). Some data may be retained for a limited period after account deletion to comply with legal obligations, resolve disputes, enforce agreements, or maintain security and audit records. Aggregated or anonymized data that can no longer be associated with an individual may be retained indefinitely for product improvement and analytical purposes."
          ]
        },
        {
          "heading": "Data security",
          "paragraphs": [
            "fitmacros implements reasonable technical and organizational security measures designed to protect your personal data against unauthorized access, alteration, disclosure, or destruction. These measures include authenticated access controls, encrypted data transmission, secure infrastructure configurations, and regular security reviews. However, no method of electronic transmission or storage is completely secure. While fitmacros strives to protect your data, it cannot guarantee absolute security and shall not be held liable for any breach caused by factors beyond its reasonable control."
          ]
        },
        {
          "heading": "Your rights and choices",
          "paragraphs": [
            "Depending on your jurisdiction, you may have certain rights regarding your personal data. fitmacros respects these rights and provides mechanisms to exercise them:"
          ],
          "bullets": [
            "Access: You can view the personal data associated with your account through the product interface at any time.",
            "Correction: You can update your profile information, targets, and preferences directly within the product.",
            "Deletion: You can request deletion of your account and associated data through the Delete Account feature, choosing either immediate deletion or a 7-day grace period.",
            "Data portability: fitmacros plans to support data export capabilities in a future product update to allow you to obtain a copy of your data in a portable format.",
            "Consent withdrawal: You can withdraw consent for optional analytics and marketing processing at any time through the Cookie Preferences page, including from the More menu while signed in. Withdrawing marketing consent blocks future sponsored placements and ad-cookie requests from fitmacros.",
            "Personalized advertising choices: You may also use browser controls and Google advertising settings to manage personalized advertising choices outside fitmacros where those controls are available.",
            "Objection: You may object to certain processing activities by contacting fitmacros through the Contact page."
          ]
        },
        {
          "heading": "International data transfers",
          "paragraphs": [
            "fitmacros may process and store your data in jurisdictions outside your country of residence, including countries where data protection laws may differ from those in your jurisdiction. When transferring data internationally, fitmacros relies on appropriate safeguards to ensure that your personal data receives an adequate level of protection consistent with applicable data protection regulations."
          ]
        },
        {
          "heading": "Children's privacy",
          "paragraphs": [
            "fitmacros is not intended for use by individuals under the age of 16. fitmacros does not knowingly collect personal data from children under 16. If fitmacros becomes aware that it has inadvertently collected personal data from a child under 16, it will take reasonable steps to delete that data promptly. If you believe that a child under 16 has provided personal data to fitmacros, please contact us through the Contact page."
          ]
        },
        {
          "heading": "Changes to this policy",
          "paragraphs": [
            "fitmacros reserves the right to update this Privacy Policy at any time to reflect changes in the product, data practices, legal requirements, or operational capabilities. When material changes are made, fitmacros will update the effective date at the top of this policy and make the revised text available through the public website. Your continued use of fitmacros after any such changes constitutes your acceptance of the revised policy. fitmacros encourages you to review this policy periodically to stay informed about how your data is handled."
          ]
        },
        {
          "heading": "Contact and questions",
          "paragraphs": [
            "If you have questions, concerns, or requests regarding this Privacy Policy or the handling of your personal data, please contact fitmacros through the Contact page. fitmacros will make reasonable efforts to respond to privacy-related inquiries in a timely manner and to address any concerns you may have about data handling practices."
          ]
        }
      ]
    },
    {
      "path": "/cookies",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain/revalidate",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Cookie Policy",
      "heading": "Cookie Policy",
      "description": "The existing web-service cookie policy and the data boundaries of this protected Lab website.",
      "eyebrow": "LEGAL · EXISTING SERVICE POLICY",
      "legalSourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "sections": [
        {
          "heading": "Scope of this protected review",
          "paragraphs": [
            "The original fitmacros web-service policy below is carried forward from the existing public website for review. It describes the existing service, not new features or data collection on this Lab website. This static review site does not offer sign-in, account deletion, payment or analytics. Final legal scope and native-release applicability remain subject to review."
          ]
        },
        {
          "heading": "Lab website storage",
          "paragraphs": [
            "No application analytics or marketing scripts, cookie preference controls or browser storage are implemented on this website. Hosting access protection may use authentication cookies separately from fitmacros website functionality."
          ]
        },
        {
          "heading": "What cookies and browser storage are",
          "paragraphs": [
            "Cookies are small text files stored in your browser. Browser storage (localStorage and sessionStorage) works similarly. fitmacros uses both to keep you signed in, remember your preferences, and make the product function correctly across sessions."
          ]
        },
        {
          "heading": "Essential cookies and storage",
          "paragraphs": [
            "These are required for fitmacros to work. They handle authentication state, session continuity, routing, theme preferences, consent choices, and core product operation. Without them, basic features like signing in and navigating between pages would break. Essential storage cannot be disabled."
          ],
          "bullets": [
            "Authentication tokens that keep you signed in securely",
            "Session identifiers for routing and product state",
            "Theme preference (dark or light mode)",
            "Consent preference records so your cookie choices are remembered",
            "Onboarding progress so incomplete setup can resume"
          ]
        },
        {
          "heading": "Analytics cookies",
          "paragraphs": [
            "fitmacros may use lightweight analytics to understand how the product is used at a high level: which pages are visited, how often key features are accessed, and where people run into friction. Analytics cookies are off by default and only activated if you explicitly allow them through the preferences panel on this page."
          ]
        },
        {
          "heading": "Marketing cookies",
          "paragraphs": [
            "fitmacros may show controlled sponsored placements inside eligible signed-in web screens for free users, but only after you explicitly allow the marketing category. Marketing cookies and advertising requests stay blocked by default until that consent exists, and they remain blocked for premium/ad-free users, native app shells, restricted flows, camera/scanner/composer surfaces, and public pages in this phase. When enabled, Google AdSense or similar advertising partners may use cookies or similar technologies to deliver, measure, personalize, frequency-cap, and protect display ads. Retargeting remains off unless it is introduced later and clearly disclosed first."
          ]
        },
        {
          "heading": "Third-party services",
          "paragraphs": [
            "fitmacros relies on third-party providers for authentication (Google Sign-In), hosting, analytics where consented, billing, email, bot protection, and advertising where marketing consent is granted. These services may set their own cookies as part of their normal operation. For advertising, Google and other partners may use cookies or similar technologies for ad delivery, measurement, personalization, fraud prevention, and frequency controls. fitmacros does not give advertisers direct access to your meal logs, saved templates, account records, or premium billing records."
          ]
        },
        {
          "heading": "Managing your preferences",
          "paragraphs": [
            "You can manage your cookie preferences using the controls below and can revisit them later from the More menu while signed in. Rejecting or withdrawing the marketing category blocks future sponsored placements and ad-cookie requests from fitmacros. You can also clear cookies through your browser settings and use Google or browser advertising settings to manage personalized advertising choices where those controls are available. Note that clearing essential cookies will sign you out and may reset your theme and consent preferences."
          ]
        }
      ]
    },
    {
      "path": "/articles/how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-01",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-01"
      ],
      "title": "How to calculate your TDEE and why most calculators get it wrong",
      "heading": "How to calculate your TDEE and why most calculators get it wrong",
      "description": "TDEE is useful as a starting estimate, not a promise. The better question is how to combine a formula, an activity assumption, and real tracking evidence without reacting too quickly.",
      "eyebrow": "Nutrition fundamentals",
      "heroAsset": "ART-01",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-05",
        "updatedAt": "2026-08-24",
        "readTime": "6 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "mifflin-1990-ree-equation",
            "title": "A new predictive equation for resting energy expenditure in healthy individuals",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "1990",
            "url": "https://pubmed.ncbi.nlm.nih.gov/2305711/",
            "supports": "Derivation of the Mifflin-St Jeor resting energy expenditure equation used as the fitmacros starting estimate."
          },
          {
            "id": "frankenfield-2005-rmr-equations",
            "title": "Comparison of predictive equations for resting metabolic rate in healthy nonobese and obese adults: a systematic review",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2005",
            "url": "https://pubmed.ncbi.nlm.nih.gov/15883556/",
            "supports": "Evidence that predictive resting-metabolic-rate equations are estimates with individual error, including comparative performance of Mifflin-St Jeor."
          },
          {
            "id": "hall-2012-energy-balance",
            "title": "Energy balance and its components: implications for body weight regulation",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "2012",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
            "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
          },
          {
            "id": "hall-guo-2017-body-weight-regulation",
            "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
            "publisher": "Gastroenterology",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
            "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "A useful TDEE estimate answers one practical question: what daily energy intake is a reasonable place to start? It does not measure your personal metabolism, guarantee maintenance at an exact calorie number, or remove the need to observe what happens after you begin following the plan.",
            "fitmacros treats calculated TDEE as the first layer of evidence. The formula gives structure on day one; later intake, weight-trend, target-history, and logging-quality data determine how much confidence should be placed in that starting estimate."
          ]
        },
        {
          "heading": "What TDEE is — and what it is not",
          "paragraphs": [
            "Total daily energy expenditure is the energy your body uses across a full day. It includes resting energy needs plus movement, training, the energy cost of processing food, and other day-to-day activity. In a consumer tracking app, TDEE is normally estimated rather than directly measured.",
            "That distinction matters. A calculated TDEE is a model built from limited inputs. It cannot see whether you walk 4,000 or 14,000 steps, whether your job is mostly seated or highly physical, how training volume changes across the week, or whether a selected activity category accurately represents your normal routine. Treating the output as an exact maintenance number gives the calculator more authority than the inputs justify."
          ]
        },
        {
          "heading": "Worked example: from Mifflin-St Jeor to a starting TDEE",
          "paragraphs": [
            "The Mifflin-St Jeor equation estimates resting energy expenditure from body weight, height, age, and sex. A common sex-specific form is 10 × weight in kilograms + 6.25 × height in centimeters − 5 × age, then +5 for male or −161 for female. fitmacros uses this equation as its resting-energy starting point.",
            "Example: consider a 35-year-old male who weighs 80 kg and is 178 cm tall. The estimate is 10 × 80 + 6.25 × 178 − 5 × 35 + 5 = about 1,743 kcal/day at rest. If the selected fitmacros activity level is moderate, the current product multiplier is 1.55, producing a starting TDEE of about 2,701 kcal/day after rounding.",
            "The arithmetic is transparent; the uncertainty is in what comes next. The 1.55 factor does not prove this person actually burns 2,701 kcal every day. It is a planning assumption that converts resting energy into a first daily estimate. A different routine, job, step count, or training pattern could make real expenditure meaningfully different even when the BMR calculation is reasonable."
          ]
        },
        {
          "heading": "Activity multipliers are useful categories, not measurements",
          "paragraphs": [
            "fitmacros currently maps its activity choices to 1.20 for sedentary, 1.375 for light, 1.55 for moderate, 1.725 for active, and 1.90 for very active. These categories make onboarding understandable, but they compress a continuous, messy behavior pattern into five labels.",
            "Two people can both choose “moderate” and still live very different weeks. One may lift four times but sit for most of the day; another may train less but work on their feet. The correct response to this uncertainty is not to search for a supposedly perfect multiplier. It is to choose the most defensible starting category and remain willing to revise the interpretation when better evidence appears."
          ]
        },
        {
          "heading": "Formula TDEE and observed TDEE answer different questions",
          "paragraphs": [
            "Formula TDEE asks, “What is a reasonable starting estimate from profile data?” An observed TDEE estimate asks, “Given reasonably complete intake data and a mature weight trend, what level of expenditure appears consistent with what actually happened?” The second can become more personal, but it is also more vulnerable to bad data.",
            "If several meals are missing, the logged intake is not total intake. If weights are sparse or clustered around unusual days, the trend can be misleading. If the calorie target changed halfway through the window, the analysis needs historical context. fitmacros therefore treats observed TDEE as guarded evidence rather than an automatic replacement for the formula estimate."
          ]
        },
        {
          "heading": "Worked evidence window: what two to three weeks can tell you",
          "paragraphs": [
            "Suppose the example user starts around 2,700 kcal/day. Over the next 18 days, most food is logged, weigh-ins are spread through the period, and average intake is close to 2,680 kcal/day. If the weight trend is broadly stable, that is evidence that the starting estimate is in the right neighborhood. It is not proof that exactly 2,680 kcal is maintenance forever, and two to three weeks is a practical fitmacros evidence window rather than a universal physiological rule.",
            "Now change one detail: only 10 of the 18 days have credible food logs. The same stable scale trend no longer supports the same conclusion because the intake side of the equation is incomplete. The appropriate interpretation is “not enough reliable execution data yet,” not “the calculator was correct.” In fitmacros terms, evidence quality changes confidence before it changes the conclusion."
          ]
        },
        {
          "heading": "Decision framework: hold, review, or adjust",
          "paragraphs": [
            "A TDEE estimate becomes useful when it supports a decision rather than becoming a number to defend. A simple framework is to ask four questions in order."
          ],
          "bullets": [
            "Is the active calorie target clearly derived from the intended goal, or has it been manually changed for a reason?",
            "Is food logging complete enough that average intake is a credible representation of what was eaten?",
            "Are weigh-ins distributed across a meaningful window rather than concentrated in a few noisy days?",
            "Has the weight trend moved in a direction that is inconsistent with the plan for long enough to justify review?"
          ]
        },
        {
          "heading": "Common mistakes that make a good estimate look bad",
          "paragraphs": [
            "The first mistake is confusing a target with actual intake. A person can have a sensible 2,300-calorie target and still average 2,550 kcal. Lowering the target does not solve that execution gap. The second is comparing today’s body weight with yesterday’s and attributing the difference to calorie balance. Short-term scale movement includes water, glycogen, gut contents, and other factors that do not map cleanly to body-fat change.",
            "Another mistake is changing several variables at once: lower calories, add cardio, change meal timing, and increase steps in the same week. Even if the outcome changes, you have made the evidence harder to interpret. The cleaner approach is to make the smallest defensible change and then hold the surrounding routine as steady as practical."
          ]
        },
        {
          "heading": "When not to adjust the estimate",
          "paragraphs": [
            "Do not adjust simply because a few scale readings were higher than expected. Do not adjust when logging has been incomplete enough that actual intake is uncertain. Do not adjust immediately after a large routine change, travel period, illness, or target change when the new pattern has not had time to settle.",
            "And do not interpret a calculator or an app estimate as individualized medical guidance. Conditions, medications, pregnancy, eating-disorder concerns, or other circumstances that materially affect nutrition needs deserve qualified clinical support rather than increasingly aggressive self-adjustment."
          ]
        },
        {
          "heading": "How fitmacros interprets TDEE",
          "paragraphs": [
            "fitmacros starts with Mifflin-St Jeor and the selected activity multiplier because a consistent starting model is better than inventing a number. After tracking begins, the product keeps the recommended estimate separate from the active user-owned plan, preserves historical target context where available, and checks logging reliability and trend maturity before stronger guidance is surfaced.",
            "The design goal is not to make the calculator appear smarter than it is. It is to make the transition from “reasonable estimate” to “better-supported personal evidence” explicit, while avoiding silent target changes when the data is still noisy or incomplete."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "A TDEE calculator is most useful when it gives you a calm starting point and then gets out of the way. Use the estimate to begin, collect enough reliable execution and trend data to evaluate it, and change the plan only when the evidence is stronger than the noise."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
              "label": "When to adjust your targets and when to stay the course"
            },
            {
              "path": "/articles/what-observed-tdee-means-and-when-you-should-not-trust-it-yet",
              "label": "What observed TDEE means — and when you should not trust it yet"
            },
            {
              "path": "/articles/manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense",
              "label": "Manual macro targets vs calculator recommendations: when each makes sense"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/how-much-protein-do-you-actually-need-per-day",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-02",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-02"
      ],
      "title": "How much protein do you actually need per day",
      "heading": "How much protein do you actually need per day",
      "description": "Protein targets should be evidence-aware and practical. For resistance-trained adults, a useful range is more helpful than pretending one exact gram target applies to everyone.",
      "eyebrow": "Protein targets",
      "heroAsset": "ART-02",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-05",
        "updatedAt": "2026-08-24",
        "readTime": "6 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "morton-2018-protein-meta-analysis",
            "title": "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults",
            "publisher": "British Journal of Sports Medicine",
            "year": "2018",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28698222/",
            "supports": "Protein intake and resistance-training outcomes, including the pooled intake breakpoint reported in the meta-analysis."
          },
          {
            "id": "helms-2014-protein-caloric-restriction",
            "title": "A systematic review of dietary protein during caloric restriction in resistance trained lean athletes: a case for higher intakes",
            "publisher": "International Journal of Sport Nutrition and Exercise Metabolism",
            "year": "2014",
            "url": "https://pubmed.ncbi.nlm.nih.gov/24092765/",
            "supports": "Higher protein considerations during energy restriction in lean, resistance-trained athletes."
          },
          {
            "id": "kerksick-2017-nutrient-timing",
            "title": "International society of sports nutrition position stand: nutrient timing",
            "publisher": "Journal of the International Society of Sports Nutrition",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28919842/",
            "supports": "Total daily protein intake and practical protein distribution considerations for exercising adults."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "For healthy adults who resistance train, roughly 1.6 g of protein per kilogram of body weight per day is a strong evidence-based reference point, and a practical planning range around 1.6–2.2 g/kg gives room for preference, goal, body composition, and dieting context. The upper end is not automatically better; it is simply one way to create margin when protein is a priority.",
            "Protein planning becomes more useful when you separate three questions: how much total protein you want to aim for, how you will distribute that target across real meals, and whether the target still fits the rest of your calorie and macro plan."
          ]
        },
        {
          "heading": "Start with an evidence range, not a magic number",
          "paragraphs": [
            "Morton and colleagues pooled resistance-training studies and found that gains in fat-free mass did not continue increasing indefinitely as protein intake rose; the meta-regression breakpoint was around 1.6 g/kg/day, with uncertainty above and below that estimate. That makes 1.6 g/kg a useful reference, not a biological switch that suddenly turns results on or off.",
            "For day-to-day planning, fitmacros treats protein as a target with context rather than a pass/fail threshold. Someone who prefers more protein for satiety, meal structure, or dieting margin may reasonably choose a higher target. Someone whose calories are lower or whose dietary pattern makes very high protein difficult may prioritize a lower but still adequate target and consistency."
          ]
        },
        {
          "heading": "Worked examples: what grams per kilogram look like in real numbers",
          "paragraphs": [
            "The easiest way to understand protein targets is to convert the range into actual grams. These examples are calculations, not individualized prescriptions."
          ],
          "bullets": [
            "60 kg body weight: 1.6 g/kg = 96 g/day; 2.0 g/kg = 120 g/day; 2.2 g/kg = 132 g/day.",
            "80 kg body weight: 1.6 g/kg = 128 g/day; 2.0 g/kg = 160 g/day; 2.2 g/kg = 176 g/day.",
            "100 kg body weight: 1.6 g/kg = 160 g/day; 2.0 g/kg = 200 g/day; 2.2 g/kg = 220 g/day."
          ]
        },
        {
          "heading": "A deficit changes the context, not the laws of protein",
          "paragraphs": [
            "During energy restriction, preserving lean mass becomes a bigger concern, especially for lean resistance-trained people pursuing substantial fat loss. Helms and colleagues reviewed this narrower population and proposed higher protein intakes expressed per kilogram of fat-free mass, not total body weight. That distinction is important: the review should not be converted into a universal 3 g/kg body-weight recommendation for everyone who is dieting.",
            "For a typical recreational tracker, the practical lesson is simpler. If calories are reduced, keep protein deliberately protected rather than allowing it to fall accidentally as portions shrink. People who are lean, training hard, or using a more demanding deficit may have stronger reasons to discuss a higher target with an appropriately qualified professional."
          ]
        },
        {
          "heading": "Maintenance and gaining phases usually need less defensive planning",
          "paragraphs": [
            "At maintenance or in a calorie surplus, energy availability is less constrained, so there is usually less reason to push protein upward simply because more calories are available. A person who already reaches a well-supported daily protein intake does not automatically gain more by converting every extra calorie into protein.",
            "This is where macro tradeoffs matter. Once protein is reasonably covered, carbohydrate and fat still have jobs in the diet and in the user’s food preferences. A protein target that crowds out everything else can make a plan harder to sustain without providing a clear practical benefit."
          ]
        },
        {
          "heading": "Worked meal distribution: make the daily target easier to hit",
          "paragraphs": [
            "Suppose an 80 kg user chooses 150 g/day. Instead of trying to “catch up” at dinner, they could plan four eating opportunities of roughly 35–40 g each: for example, 35 g at breakfast, 40 g at lunch, 35 g in a snack or smaller meal, and 40 g at dinner. The exact meal pattern is flexible; the purpose is to remove the late-day surprise of discovering that most of the target is still missing.",
            "The ISSN nutrient-timing position stand emphasizes that total daily intake is the priority while also discussing practical distribution across the day for exercising adults. That fits a tracker well: use meal distribution as a workflow tool, not as a reason to panic when one meal is smaller than another."
          ]
        },
        {
          "heading": "Decision framework: choose a target you can actually execute",
          "paragraphs": [
            "A useful protein target should pass four checks."
          ],
          "bullets": [
            "Evidence: is the target inside a defensible range for your goal and training context?",
            "Calories: can you hit it without making the rest of the calorie plan unnecessarily restrictive?",
            "Meals: can your normal food pattern reach the target without requiring constant rescue snacks or supplements?",
            "Consistency: are you close to the target across the week, or is the number so ambitious that it produces repeated misses?"
          ]
        },
        {
          "heading": "Common protein-tracking mistakes",
          "paragraphs": [
            "One mistake is confusing the weight of a food with grams of protein. A 150 g serving of a food does not mean it contains 150 g of protein; the nutrition entry determines the macro amount. Another is treating every day as a competition to exceed the target, when the purpose of a target is to create a repeatable baseline.",
            "A third mistake is ignoring the calorie cost of the foods used to reach protein. Two meals can provide similar protein while contributing very different amounts of fat, carbohydrate, and total energy. If calories are repeatedly high while protein is on target, the next question is not “How do I add more protein?” but “Which parts of the meal are crowding the remaining budget?”"
          ]
        },
        {
          "heading": "When not to chase a higher protein number",
          "paragraphs": [
            "Do not raise protein merely because a larger number feels more serious. If the current target is already well supported and easy to maintain, the marginal benefit of pushing higher may be small while the food cost, digestive burden, or restriction elsewhere in the diet becomes larger.",
            "People with kidney disease or other medical conditions that affect protein needs should not use a general fitness article to set an individualized target. Pregnancy, eating-disorder concerns, and other clinically significant nutrition situations also deserve qualified support."
          ]
        },
        {
          "heading": "How fitmacros approaches protein targets",
          "paragraphs": [
            "fitmacros uses body weight and goal context to produce a recommended starting target, but the active target remains user-owned. The product can show whether a manual protein target is meaningfully different from the recommendation without silently replacing it.",
            "In day-to-day guidance, protein is also interpreted alongside the calorie budget and the other macros. Hitting protein does not automatically mean the overall plan is on track, and missing protein on one day does not justify an extreme correction the next day. The useful signal is the repeatable pattern."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "For most resistance-trained adults, protein planning works best as a range plus a meal system: choose a defensible daily target, distribute it across foods you already like, and keep enough room in the plan for calories, carbohydrate, fat, and normal life."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/cutting-vs-bulking-vs-maintenance-how-to-choose-and-how-long-to-stay",
              "label": "Cutting vs bulking vs maintenance: how to choose and how long to stay"
            },
            {
              "path": "/articles/meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
              "label": "Meal prep for macro tracking: the approach that actually saves time"
            },
            {
              "path": "/articles/manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense",
              "label": "Manual macro targets vs calculator recommendations: when each makes sense"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/cutting-vs-bulking-vs-maintenance-how-to-choose-and-how-long-to-stay",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-03",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-03"
      ],
      "title": "Cutting vs bulking vs maintenance: how to choose and how long to stay",
      "heading": "Cutting vs bulking vs maintenance: how to choose and how long to stay",
      "description": "Cut, gain, and maintenance are different planning directions, not identities. Choose the phase that matches your goal, evidence, recovery, and ability to execute it consistently.",
      "eyebrow": "Planning phases",
      "heroAsset": "ART-03",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-05",
        "updatedAt": "2026-08-24",
        "readTime": "7 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "aragon-2017-diets-body-composition",
            "title": "International society of sports nutrition position stand: diets and body composition",
            "publisher": "Journal of the International Society of Sports Nutrition",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28630601/",
            "supports": "Dietary approaches to changing body composition and the importance of sustainable energy-balance strategies."
          },
          {
            "id": "garthe-2011-weight-loss-rate",
            "title": "Effect of two different weight-loss rates on body composition and strength and power-related performance in elite athletes",
            "publisher": "International Journal of Sport Nutrition and Exercise Metabolism",
            "year": "2011",
            "url": "https://pubmed.ncbi.nlm.nih.gov/21558571/",
            "supports": "A controlled comparison of slower and faster weight-loss rates in athletes and their body-composition/performance outcomes."
          },
          {
            "id": "helms-2014-protein-caloric-restriction",
            "title": "A systematic review of dietary protein during caloric restriction in resistance trained lean athletes: a case for higher intakes",
            "publisher": "International Journal of Sport Nutrition and Exercise Metabolism",
            "year": "2014",
            "url": "https://pubmed.ncbi.nlm.nih.gov/24092765/",
            "supports": "Higher protein considerations during energy restriction in lean, resistance-trained athletes."
          },
          {
            "id": "hall-guo-2017-body-weight-regulation",
            "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
            "publisher": "Gastroenterology",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
            "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "A cut aims for a sustained energy deficit, a gaining phase aims for a controlled surplus, and maintenance aims to keep energy intake near the level that supports relative weight stability. None of those phases is automatically “better.” The useful choice is the one that matches the outcome you want and the routine you can realistically sustain.",
            "The most common planning error is choosing a phase from emotion and then judging it before enough reliable data exists. A better process is to decide the direction, set a moderate starting plan, define what evidence would make you hold or stop, and preserve the historical context of every target change."
          ]
        },
        {
          "heading": "Define the job of each phase before choosing one",
          "paragraphs": [
            "Cutting is appropriate when the primary goal is to reduce body mass or body fat and the person can support a calorie deficit without turning the plan into a cycle of restriction and compensation. A gaining phase is appropriate when the priority is supporting muscle gain and training progression and the person accepts that some body-weight gain will occur. Maintenance is appropriate when stability, recovery from dieting, skill-building, or simply holding a current body weight is the priority.",
            "Those definitions sound obvious, but they prevent a common mistake: using a cut to solve dissatisfaction that is not actually about body weight, or using a bulk because training has stalled when the bigger problem is sleep, programming, or inconsistency. The phase should solve the right problem."
          ]
        },
        {
          "heading": "Decision framework: which phase fits the current situation?",
          "paragraphs": [
            "Use the goal as the first filter, then use capacity and evidence as the second. The following matrix is deliberately simple."
          ],
          "bullets": [
            "Choose a cut when fat loss is the clear priority, tracking and meal structure are reasonably stable, and a moderate deficit is compatible with training, recovery, and daily life.",
            "Choose maintenance when the goal is unclear, recent data is noisy, adherence is poor, life stress is high, or a previous phase has become difficult to execute well.",
            "Choose a gaining phase when muscle gain and training progression are the priority, maintenance habits are stable, and a controlled surplus can be maintained without treating rapid scale gain as success.",
            "Hold the current phase when the plan is working and the desire to change is mainly a reaction to a short run of scale noise or one difficult week."
          ]
        },
        {
          "heading": "Worked example: the same person, three different directions",
          "paragraphs": [
            "Imagine a user whose current evidence supports an estimated maintenance intake around 2,400 kcal/day. A moderate cut might start around 2,100–2,150 kcal, maintenance around 2,400 kcal, and a controlled gain around 2,550–2,650 kcal. These numbers are examples, not universal prescriptions; the point is that the three phases can differ by a few hundred calories rather than by dramatic swings.",
            "Now imagine the same user has been eating around 2,700 kcal while logging only half their days. Moving the target from 2,100 to 1,900 kcal would not make the cut more evidence-based. The first problem is execution data. Phase selection and target quality cannot be evaluated cleanly when the actual intake pattern is unknown."
          ]
        },
        {
          "heading": "Aggressive versus moderate changes: faster is not automatically better",
          "paragraphs": [
            "Research on dieting athletes gives a useful caution about aggressive loss rates. In Garthe and colleagues’ randomized study, athletes assigned to a slower weekly loss target had better lean-mass and strength outcomes than the faster-loss group. That does not establish one ideal rate for every person, but it does show why “more deficit” should not be treated as automatically superior.",
            "The same principle applies to gaining phases in the opposite direction. A large surplus can make the scale rise faster, but scale speed alone does not tell you how much of that gain is muscle. The practical objective is enough energy to support the phase without making unnecessary rate of change the goal itself."
          ]
        },
        {
          "heading": "How long should a phase last?",
          "paragraphs": [
            "There is no single evidence-based duration that every cut, maintenance block, or gaining phase must follow. Duration depends on starting point, goal size, rate of change, training, health context, and whether the plan remains executable. A phase that is still producing the intended trend with manageable hunger, recovery, and adherence does not need to end because a calendar says eight or twelve weeks have passed.",
            "Use time as an evidence window, not a deadline. Short phases can be too noisy to judge, while very long phases can outlast the circumstances that made the original target reasonable. The better question is whether the current phase still has a clear purpose and whether the evidence still supports the current target."
          ]
        },
        {
          "heading": "Entry and exit signals are more useful than arbitrary dates",
          "paragraphs": [
            "Before starting a phase, define what would count as success, what would justify holding, and what would make you stop. For a cut, useful signals can include a mature downward weight trend, acceptable training performance, and a routine that remains sustainable. Reasons to stop or pause can include persistent inability to execute the plan, concerning symptoms, or a goal that has already been reached.",
            "For a gaining phase, the same logic applies: monitor the weight trend, training progression, waist or body-composition context if you choose to track it, and whether the surplus is actually controlled. Maintenance can be considered successful when the target supports stability and creates a reliable baseline for the next decision."
          ]
        },
        {
          "heading": "Why maintenance is an active phase, not a failure to choose",
          "paragraphs": [
            "Maintenance is useful when you need a clean baseline. It can help separate “my plan is wrong” from “my routine has been too inconsistent to know.” It is also a practical place to learn repeat meals, improve logging completeness, stabilize training, or simply stop pursuing scale change for a while.",
            "The evidence review by Aragon and colleagues emphasizes that multiple dietary approaches can work when energy balance and adherence are appropriate. That supports a broader principle: a phase is only useful if the person can actually live inside it. Maintenance is often the best choice when adding more pressure would make the data and the experience worse."
          ]
        },
        {
          "heading": "Common phase-selection mistakes",
          "paragraphs": [
            "The first mistake is switching because of one bad weigh-in. The second is treating a harder plan as a more serious plan. The third is using a new target to solve an adherence problem. The fourth is changing calories while also changing training, steps, meal timing, and supplements, then assuming the scale can tell you which change mattered.",
            "Another common mistake is judging old days against the new phase. If a target changed mid-month, the first half of the month should still be interpreted against the target that existed then. Historical target context is part of the evidence, not administrative trivia."
          ]
        },
        {
          "heading": "When not to switch phases",
          "paragraphs": [
            "Do not switch when the only evidence is a few days of scale movement. Do not start an aggressive deficit during a period when logging is already unreliable and the plan cannot be evaluated. Do not use a general body-composition phase as a substitute for medical nutrition care or as a response to symptoms that need professional evaluation.",
            "If pregnancy, an eating disorder, a medical condition, medication-related nutrition needs, or another clinically significant factor is present, individualized advice belongs with an appropriately qualified health professional rather than an app phase-selection framework."
          ]
        },
        {
          "heading": "How fitmacros handles phase transitions",
          "paragraphs": [
            "fitmacros generates a goal-aware recommended starting target, but the active plan remains separate. When you manually choose a different calorie or macro target, the product can explain the difference without silently overriding your decision.",
            "When targets change, historical snapshots allow past logs to remain tied to the plan that was active on those days. That makes phase comparisons more honest: a maintenance day is not reclassified as “over target” because a later cut lowered today’s calorie goal."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Choose a phase by purpose, capacity, and evidence. Start moderately, define the signals that would justify holding or changing course, and remember that maintenance is a legitimate decision whenever the data or your life is not ready for a more aggressive direction."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
              "label": "How to calculate your TDEE and why most calculators get it wrong"
            },
            {
              "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
              "label": "When to adjust your targets and when to stay the course"
            },
            {
              "path": "/articles/manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense",
              "label": "Manual macro targets vs calculator recommendations: when each makes sense"
            },
            {
              "path": "/articles/why-historical-targets-matter-when-reviewing-old-food-logs",
              "label": "Why historical targets matter when reviewing old food logs"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/why-most-macro-trackers-quit-in-week-three-and-how-to-not-be-one-of-them",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-04",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-04"
      ],
      "title": "Why most macro trackers quit in week three and how to not be one of them",
      "heading": "Why most macro trackers quit in week three and how to not be one of them",
      "description": "“Week three” is a useful shorthand for the point when novelty fades. The real problem is not a scientific deadline; it is whether the logging workflow still feels worth repeating.",
      "eyebrow": "Adherence",
      "heroAsset": "ART-04",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-05",
        "updatedAt": "2026-08-24",
        "readTime": "6 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "burke-2011-self-monitoring-review",
            "title": "Self-monitoring in weight loss: a systematic review of the literature",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2011",
            "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
            "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
          },
          {
            "id": "burke-2012-mhealth-self-monitoring",
            "title": "Using mHealth technology to enhance self-monitoring for weight loss: a randomized trial",
            "publisher": "American Journal of Preventive Medicine",
            "year": "2012",
            "url": "https://pubmed.ncbi.nlm.nih.gov/22704741/",
            "supports": "Use of electronic dietary self-monitoring and feedback as part of a longer-term behavioral intervention."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "There is no good evidence that exactly “week three” is a universal behavioral cliff. The phrase is useful because many trackers recognize the experience: the first burst of motivation fades, the food database is no longer interesting, and the workflow has to survive on convenience rather than novelty.",
            "Research on dietary self-monitoring supports the value of tracking as part of behavioral weight-management programs, while also showing that adherence to self-monitoring is itself a real challenge. The practical response is not to demand perfect discipline. It is to make the repeated logging action easier and to treat missing data honestly when it occurs."
          ]
        },
        {
          "heading": "The real friction audit: where does tracking slow you down?",
          "paragraphs": [
            "Before blaming motivation, list the moments that create the most resistance. Is breakfast easy but dinner chaotic? Do restaurant meals trigger an all-or-nothing response? Are you repeatedly searching for the same foods? Do you abandon the day because one meal was hard to estimate? These are workflow problems, and workflow problems can be redesigned.",
            "A friction audit should be concrete. “I need more discipline” is not actionable. “Lunch takes six searches because I rebuild the same bowl every day” is actionable. So is “I stop logging after an unplanned dinner because I feel the day is already ruined.” The more specific the failure point, the smaller the fix can be."
          ]
        },
        {
          "heading": "Minimum viable logging day: preserve the habit before perfecting it",
          "paragraphs": [
            "A minimum viable logging day is a fitmacros workflow concept, not a scientific threshold. It means deciding what the simplest honest version of tracking looks like on a difficult day. For one person that may be logging the main meals and estimating an uncertain restaurant dish. For another it may be using a saved meal and one quick custom entry instead of abandoning the day entirely.",
            "The goal is not to make incomplete logging look complete. If part of the day is unknown, the data should remain lower confidence. The benefit is behavioral: you preserve the act of returning to the log without pretending the record is more precise than it is."
          ]
        },
        {
          "heading": "Worked example: turn a five-minute lunch log into a reusable action",
          "paragraphs": [
            "Suppose lunch is usually chicken, rice, vegetables, and a sauce. Logging each component from search every weekday may be tolerable for a few days but unnecessary once the combination is stable. Save the combination as a meal or template, then adjust only the component that changes — perhaps the rice portion or sauce.",
            "The time saving is not the only benefit. Reusing a known template also reduces the chance that Tuesday’s “same lunch” is logged with a completely different database entry from Monday’s. The tracking system becomes more consistent because the repeated behavior becomes more standardized."
          ]
        },
        {
          "heading": "Repeat meals are leverage, not a requirement to eat identically",
          "paragraphs": [
            "Repeatability is about structure, not monotony. A protein anchor plus a familiar carbohydrate base can become a template even if the vegetables, seasoning, fruit, or sauce change. Breakfast can have two default versions instead of one. The goal is to make common choices fast while leaving space for normal variety.",
            "This matters because self-monitoring studies consistently report adherence as a central part of the intervention. Technology can reduce the burden of recording, but the app cannot eliminate the behavioral cost if every meal still requires building a new entry from scratch. Saved meals, recent foods, quick logging, and simple defaults are therefore not cosmetic features; they are friction-control tools."
          ]
        },
        {
          "heading": "Recovery plan: what to do after a missed meal or missed day",
          "paragraphs": [
            "The recovery rule is simple: resume at the next practical opportunity. Do not turn one gap into a week-long gap because the record is no longer “perfect.” If you can reconstruct an important meal accurately enough to be useful, log it. If you cannot, leave the uncertainty visible instead of inventing precision from memory.",
            "Avoid compensatory behavior solely to make the diary look better. Eating dramatically less the next day does not repair yesterday’s data. It creates a new behavior change that makes the week harder to interpret. The cleanest recovery is usually a return to the normal plan."
          ]
        },
        {
          "heading": "Incomplete logs should lower confidence, not count as failed adherence",
          "paragraphs": [
            "This is one of the most important fitmacros principles. If a day has incomplete food data, the system does not know whether total intake was over target, under target, or close to target. Missing information is uncertainty, not proof of failure.",
            "That distinction protects both the analysis and the user. If missing days are treated as automatic misses, adherence scores punish uncertainty. If they are silently treated as perfect days, the analysis becomes falsely optimistic. A better system separates “what was logged” from “how confidently can we judge the day?”"
          ]
        },
        {
          "heading": "Decision framework: simplify before you quit",
          "paragraphs": [
            "When tracking starts to feel unsustainable, change the workflow before abandoning the goal. Ask these questions in order."
          ],
          "bullets": [
            "Which meal or context causes the most repeated logging friction?",
            "Can that meal become a saved template, quick entry, or two-option default?",
            "Are you demanding unnecessary precision from foods that can only be estimated anyway?",
            "Are missed entries being treated as a data-quality issue, or as a personal failure?",
            "Can you reduce the number of daily decisions while keeping the record honest enough to remain useful?"
          ]
        },
        {
          "heading": "Common mistakes that make tracking emotionally expensive",
          "paragraphs": [
            "One mistake is using each day as a pass/fail score. Another is trying to reconstruct uncertain meals with false precision. A third is adding more tracking complexity whenever results slow down: more notes, more measurements, more rules, more food categories. Complexity can create the feeling of control while making the core habit harder to maintain.",
            "The opposite mistake is pretending data quality does not matter. “Just log something” is not useful if the entries become so approximate that calorie and macro conclusions are no longer trustworthy. Sustainable tracking is the balance between enough accuracy to support decisions and low enough friction to keep doing it."
          ]
        },
        {
          "heading": "When not to push harder",
          "paragraphs": [
            "If tracking is causing significant distress, obsessive behavior, or worsening an eating-disorder concern, the answer is not a more efficient logging workflow. Stop treating the app as the solution and seek appropriate professional support.",
            "Likewise, if life circumstances temporarily make detailed logging unrealistic, a simpler period can be more useful than forcing incomplete data into high-confidence conclusions. The system should become less judgmental as evidence gets weaker, not more aggressive."
          ]
        },
        {
          "heading": "How fitmacros is designed to reduce tracking friction",
          "paragraphs": [
            "fitmacros emphasizes repeatable logging paths: recent foods, saved meals and templates, quick entry, and other shortcuts that reduce the cost of common actions. The product also separates logging reliability from plan quality so a rough week does not automatically trigger a target change.",
            "That is the larger lesson behind the “week three” title. Long-term tracking is not won by maintaining launch-day excitement. It is won when the ordinary version of the workflow is simple enough to repeat and honest enough to trust."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "If tracking is becoming difficult, do not immediately ask for more motivation. Find the slowest repeated action, simplify it, define how you will recover from missing data, and protect the distinction between an imperfect record and a failed plan."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
              "label": "Meal prep for macro tracking: the approach that actually saves time"
            },
            {
              "path": "/articles/why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
              "label": "Why incomplete food logging should lower confidence, not count as failed adherence"
            },
            {
              "path": "/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
              "label": "How to tell whether your calorie target is wrong or your execution is inconsistent"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-05",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-05"
      ],
      "title": "Meal prep for macro tracking: the approach that actually saves time",
      "heading": "Meal prep for macro tracking: the approach that actually saves time",
      "description": "The best meal prep system does two jobs at once: it makes eating easier and makes repeated logging easier. Build reusable meal modules instead of chasing a perfect seven-day menu.",
      "eyebrow": "Meal prep",
      "heroAsset": "ART-05",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-05",
        "updatedAt": "2026-08-24",
        "readTime": "6 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "ducrot-2017-meal-planning",
            "title": "Meal planning is associated with food variety, diet quality and body weight status in a large sample of French adults",
            "publisher": "International Journal of Behavioral Nutrition and Physical Activity",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28153017/",
            "supports": "Observational evidence linking meal planning with food variety and diet quality; association does not establish causation."
          },
          {
            "id": "burke-2011-self-monitoring-review",
            "title": "Self-monitoring in weight loss: a systematic review of the literature",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2011",
            "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
            "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "Meal prep is useful for macro tracking when it reduces repeated decisions. It is not automatically better because food was cooked on Sunday, and it does not need to mean seven identical containers. The useful system is the one that makes common meals predictable enough to assemble and log quickly while leaving room for variety.",
            "The research base on meal planning is more limited than the internet often implies. Observational work such as Ducrot and colleagues found associations between meal planning and diet quality, but it does not prove that meal prep itself causes better outcomes. For fitmacros, the strongest value is a practical one: repeatable meals can reduce logging friction and make planned macro tradeoffs easier to see."
          ]
        },
        {
          "heading": "Build meal templates from modules, not rigid menus",
          "paragraphs": [
            "Start with three types of modules: a protein anchor, a carbohydrate or produce base, and an energy/flavor module that may include fats, sauces, cheese, dressings, or other additions. The point is not to classify foods as good or bad. It is to make the parts of the meal visible so you can adjust one part without redesigning everything.",
            "For example, lunch might use one of two protein anchors, one of two carbohydrate bases, and several vegetables or sauces. That creates multiple combinations from a small prep workload. The same saved meal can then be duplicated and edited instead of rebuilt from search every time."
          ]
        },
        {
          "heading": "Worked macro example: protect the protein anchor, then adjust the modules",
          "paragraphs": [
            "Imagine a hypothetical meal template with 40 g protein, 60 g carbohydrate, and 15 g fat. Using standard macro energy values, that is about 535 kcal: 160 kcal from protein, 240 from carbohydrate, and 135 from fat. The numbers are illustrative rather than nutrition facts for a specific recipe.",
            "If the day is running low on carbohydrate but calories still have room, increase the carbohydrate module while leaving the protein anchor alone. If protein is on target but calories are tight, inspect the higher-fat additions before adding more lean protein. Thinking in modules makes the tradeoff obvious because each change has a specific job."
          ]
        },
        {
          "heading": "Two prep styles: batch meals versus component prep",
          "paragraphs": [
            "Batch-meal prep means assembling complete servings in advance. It is fast at eating time and makes portions highly repeatable, but it can feel monotonous and gives less flexibility when appetite or plans change. Component prep means cooking the building blocks separately — for example, a protein, rice or potatoes, chopped vegetables, and sauces — then assembling different combinations through the week.",
            "Neither style is inherently more accurate. Batch meals reduce daily choices; component prep makes it easier to scale portions. Choose the style that removes the friction you actually have. If you hate reheated complete meals, a perfectly optimized batch system will not survive long enough to matter."
          ]
        },
        {
          "heading": "Shopping and prep workflow: make the next meal obvious",
          "paragraphs": [
            "A practical weekly workflow can be small. Choose two or three protein anchors, two carbohydrate bases, a few produce options, and two or three flavor additions. Shop for those components, prep the slowest items first, and save the combinations you are most likely to repeat.",
            "The goal is to reduce the number of decisions at 12:30 p.m. on a workday. If lunch requires choosing from twenty possibilities, weighing six ingredients, and searching a database from scratch, prep has not solved the logging problem. If the same lunch can be assembled from familiar modules and loaded from a saved template, it has."
          ]
        },
        {
          "heading": "Bulk cooking math: divide the recipe, not your attention",
          "paragraphs": [
            "Suppose a cooked batch contains 800 g of a prepared protein mixture and you intend to use four equal servings. Dividing the batch into four roughly equal portions gives about 200 g per serving. If the recipe entry in your tracker represents the whole batch, the cleanest logging method is to define the number of servings once and reuse that serving rather than recreating ingredient math every day.",
            "For mixed dishes where ingredients cook down unevenly, recipe-level tracking can be more useful than pretending every visible spoonful contains exactly the same ratio of ingredients. Precision should match what you can actually measure."
          ]
        },
        {
          "heading": "Leftovers and flexible meals: plan for variation instead of fighting it",
          "paragraphs": [
            "A sustainable prep system needs an answer for leftovers, social meals, and schedule changes. One simple strategy is to prep enough for the predictable workday meals and leave one or two meals intentionally flexible. Another is to freeze extra portions rather than forcing yourself to eat them because they exist.",
            "If a planned dinner changes, keep the day’s structure instead of trying to make the substitute identical. You can preserve the protein anchor, estimate the uncertain parts honestly, and continue. The purpose of meal prep is to reduce decision load, not to make deviation feel like failure."
          ]
        },
        {
          "heading": "Decision framework: which meals deserve a template?",
          "paragraphs": [
            "Not every meal needs to be saved. Prioritize the meals that repeat often enough to repay the setup effort."
          ],
          "bullets": [
            "Save meals you eat at least often enough that rebuilding them feels repetitive.",
            "Save meals whose portions are fairly stable or easy to edit from a known baseline.",
            "Keep variable restaurant meals as estimates instead of forcing them into a false “perfect template.”",
            "Use separate templates when two versions have meaningfully different macros rather than one vague average that fits neither."
          ]
        },
        {
          "heading": "Common meal-prep mistakes",
          "paragraphs": [
            "The biggest mistake is optimizing for variety before optimizing for repeatability. Seven different lunches may look impressive but create seven recipes, seven logs, and seven chances for prep fatigue. Another mistake is using hidden high-calorie additions inconsistently — oils, dressings, sauces, cheese, or toppings — then blaming the main meal when totals drift.",
            "A third mistake is prepping portions that match a theoretical target but not your actual appetite. If every dinner leaves you hungry, the system will generate unplanned additions. If every lunch is too large, food is wasted or portions become unpredictable. Adjust the template from real use rather than preserving the original plan for its own sake."
          ]
        },
        {
          "heading": "When not to meal-prep harder",
          "paragraphs": [
            "Do not add more recipes when the current problem is simply that you do not use the ones already prepared. Do not weigh every garnish if that level of precision is what makes you stop tracking. And do not use meal prep to remove all flexibility from a social or family food routine that matters to you.",
            "For medical nutrition needs, food allergies, gastrointestinal conditions, pregnancy, or other situations requiring individualized meal planning, a general tracking workflow is not a replacement for qualified clinical advice."
          ]
        },
        {
          "heading": "How fitmacros connects meal prep to tracking",
          "paragraphs": [
            "fitmacros treats saved meals and templates as execution tools. Their value is not that the app prefers repetitive eating; it is that common combinations can be logged with fewer steps and then adjusted when the real meal changes.",
            "That makes meal prep part of the logging-reliability system. A familiar meal is easier to record consistently, which can improve the quality of later trend interpretation without requiring the person to eat exactly the same menu every day."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "The most useful meal prep plan is a small library of flexible modules and saved combinations. Prep the decisions you repeat, keep uncertain meals honest, and let the system save time in both the kitchen and the log."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/why-most-macro-trackers-quit-in-week-three-and-how-to-not-be-one-of-them",
              "label": "Why most macro trackers quit in week three and how to not be one of them"
            },
            {
              "path": "/articles/how-much-protein-do-you-actually-need-per-day",
              "label": "How much protein do you actually need per day"
            },
            {
              "path": "/articles/why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
              "label": "Why incomplete food logging should lower confidence, not count as failed adherence"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-06",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-06"
      ],
      "title": "When to adjust your targets and when to stay the course",
      "heading": "When to adjust your targets and when to stay the course",
      "description": "A target should change because reliable evidence says the plan deserves review — not because one weigh-in, one difficult day, or one incomplete week created anxiety.",
      "eyebrow": "Adjustments",
      "heroAsset": "ART-06",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-05",
        "updatedAt": "2026-08-24",
        "readTime": "7 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "hall-guo-2017-body-weight-regulation",
            "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
            "publisher": "Gastroenterology",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
            "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
          },
          {
            "id": "hall-2012-energy-balance",
            "title": "Energy balance and its components: implications for body weight regulation",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "2012",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
            "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
          },
          {
            "id": "self-weighing-2016-systematic-review",
            "title": "Self-weighing in weight management interventions: a systematic review of literature",
            "publisher": "Obesity Reviews",
            "year": "2016",
            "url": "https://pubmed.ncbi.nlm.nih.gov/26896865/",
            "supports": "Evidence on regular self-weighing as one component of weight-management interventions rather than a stand-alone diagnosis of progress."
          },
          {
            "id": "burke-2011-self-monitoring-review",
            "title": "Self-monitoring in weight loss: a systematic review of the literature",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2011",
            "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
            "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "The safest default in target adjustment is not “never change” and not “change as soon as progress slows.” It is: first decide whether the evidence is good enough to diagnose the problem. A calorie target can be wrong while execution is excellent, and a calorie target can be perfectly reasonable while actual intake is inconsistent or incompletely logged.",
            "fitmacros therefore separates plan quality from execution quality. The product is designed to ask whether the target, the logging coverage, the weight-trend evidence, and the historical context all support the same conclusion before a stronger adjustment recommendation is surfaced."
          ]
        },
        {
          "heading": "Start with the plan-versus-execution diagnosis",
          "paragraphs": [
            "Before changing a target, compare the active plan with what was actually logged. If the target is 2,200 kcal but reliably logged intake averages closer to 2,450 kcal, the first diagnosis is an execution gap. Lowering the target to 2,000 kcal would widen the gap between the plan and behavior; it would not prove the original target was too high.",
            "The opposite case is also possible. If intake is consistently close to the active target, logging coverage is strong, weigh-ins are reasonably distributed, and the weight trend still moves in a direction that conflicts with the goal, then the target itself deserves review. The key is to earn that conclusion with evidence rather than infer it from frustration."
          ]
        },
        {
          "heading": "Worked example: same scale result, two different decisions",
          "paragraphs": [
            "Case A: a user has a 2,200-calorie cut target. Over a three-week window, the logged average is 2,430 kcal and several restaurant meals are missing. Weight is roughly flat. The correct conclusion is not that maintenance must be 2,200 kcal. The intake data does not show sustained execution of the target, and missing meals make the average itself uncertain. The next action is to improve logging and execution before lowering calories.",
            "Case B: the same 2,200-calorie target is logged consistently, the average is close to target, historical target context is intact, weigh-ins are spread across the window, and the trend remains flat after an adequate observation period. That pattern gives a stronger reason to review the target. The same “flat scale” outcome produces a different decision because the evidence quality is different."
          ]
        },
        {
          "heading": "Logging coverage is part of the evidence, not a side note",
          "paragraphs": [
            "Dietary self-monitoring research supports tracking as one component of behavioral weight-management interventions, while also showing that adherence to self-monitoring varies and can be difficult to maintain. From an analysis perspective, that means an app should not quietly treat an unlogged day as if total intake were known.",
            "If several days are incomplete, the system should become less confident about calorie conclusions. “Not enough evidence” is a valid result. It is often more useful than producing a precise recommendation from incomplete inputs."
          ]
        },
        {
          "heading": "Weight trends are useful only when you respect their noise",
          "paragraphs": [
            "Daily body weight is influenced by more than changes in fat mass. Short-term movement can reflect water, glycogen, gastrointestinal contents, sodium intake, and other normal variation. Energy-balance models also show that body-weight change is dynamic rather than a simple fixed conversion from daily calories to fat mass.",
            "For that reason, fitmacros emphasizes trends and distributed observations rather than reacting to a single day. Regular self-weighing can be useful as part of a weight-management process, but the value comes from the pattern over time. More scale readings do not make one unusual morning more meaningful."
          ]
        },
        {
          "heading": "Historical targets matter before you judge old days",
          "paragraphs": [
            "Suppose a user followed a 2,300-calorie target from August 1–15 and changed to 2,050 kcal on August 16. A 2,250-calorie day on August 10 was below the target that existed then. If today’s 2,050-calorie target is applied retrospectively, that same day would suddenly look 200 calories over target even though the plan at the time said otherwise.",
            "This is why fitmacros preserves historical target snapshots where available. A past day should be judged against the plan that governed that day. If that context is missing, the product can fall back to the current target, but confidence in the interpretation should be lower."
          ]
        },
        {
          "heading": "Small adjustment example: change one lever and hold it",
          "paragraphs": [
            "When the evidence genuinely supports a change, fitmacros favors a small, explainable adjustment rather than a dramatic reset. For example, a user with a well-executed 2,200-calorie target might test 2,050–2,100 kcal rather than immediately dropping to 1,700. A 100–200 kcal change is an example of a conservative product adjustment, not a universal clinical rule.",
            "The reason for changing one lever at a time is interpretability. If calories drop by 400, steps rise by 5,000, cardio doubles, and meal timing changes simultaneously, the next two weeks cannot tell you which change mattered. Smaller controlled changes produce cleaner evidence and are easier to reverse if the result is poor."
          ]
        },
        {
          "heading": "Decision framework: when the evidence supports a target review",
          "paragraphs": [
            "A target review becomes more defensible when the following conditions line up."
          ],
          "bullets": [
            "The active target is known and the historical target context for the review window is intact.",
            "Food logging is complete enough that average intake is credible rather than obviously understated by missing days or meals.",
            "Weigh-ins are distributed across a meaningful period and the trend is mature enough to interpret.",
            "Actual intake is reasonably close to the active target, so execution is not the obvious primary problem.",
            "The weight trend is persistently inconsistent with the intended goal, and there is no recent routine disruption that makes the window unusually noisy."
          ]
        },
        {
          "heading": "Common mistakes before an adjustment",
          "paragraphs": [
            "The first mistake is using a target change as punishment for an over-target day. The second is mistaking unlogged food for a calorie deficit. The third is changing the plan after only a few days because the scale did not respond immediately. The fourth is using today’s target to judge historical logs after a mid-window change.",
            "Another mistake is assuming that a manually chosen target is automatically wrong because it differs from a calculator recommendation. A manual target may reflect coaching, sport demands, personal preference, or a deliberate experiment. The app can show the difference, but ownership matters."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Delay a target change when the observation window includes travel, illness, major schedule disruption, a recent target change, unusually sparse food logs, or too few useful weigh-ins. Those conditions do not prove the current target is correct; they mean the evidence is not clean enough to justify a confident conclusion yet.",
            "Also avoid self-directed calorie reductions when symptoms, pregnancy, an eating disorder, a medical condition, medication effects, or another clinically significant concern changes the nutrition question. Those situations deserve individualized professional guidance rather than increasingly aggressive app targets."
          ]
        },
        {
          "heading": "Manual targets remain user-owned",
          "paragraphs": [
            "fitmacros distinguishes the recommended target from the active target on purpose. The engine can explain that a manual plan is materially different from the recommended starting point, but it does not silently overwrite the user’s choice. A recommendation is evidence for a decision, not the decision itself.",
            "That separation also makes review more honest. If a user deliberately tests a manual target, the product can later evaluate the execution and trend of that actual plan rather than pretending the recommended target was followed all along."
          ]
        },
        {
          "heading": "How fitmacros decides whether to hold or review",
          "paragraphs": [
            "The fitmacros approach is conservative about strong guidance. It combines target alignment, logging reliability, historical context, adherence patterns, and trend maturity. Observed TDEE can add evidence when its guardrails pass, but weak coverage or implausible estimates should send the system back toward the formula baseline rather than trigger an automatic correction.",
            "The product is intentionally designed to tolerate “hold” as a useful answer. Not every fluctuation should become a recommendation. Sometimes the best decision is to keep the current plan, improve the evidence, and review again when the data can actually distinguish target problems from execution problems."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Change targets when the evidence is mature enough to explain why. If logging is incomplete, the trend is noisy, or the plan was not actually executed, improve the evidence first. When a change is justified, make it small enough that the next window can teach you something."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
              "label": "How to calculate your TDEE and why most calculators get it wrong"
            },
            {
              "path": "/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
              "label": "How to tell whether your calorie target is wrong or your execution is inconsistent"
            },
            {
              "path": "/articles/how-to-read-a-weight-trend-without-overreacting-to-daily-scale-changes",
              "label": "How to read a weight trend without overreacting to daily scale changes"
            },
            {
              "path": "/articles/why-historical-targets-matter-when-reviewing-old-food-logs",
              "label": "Why historical targets matter when reviewing old food logs"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-07",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-07"
      ],
      "title": "How to tell whether your calorie target is wrong or your execution is inconsistent",
      "heading": "How to tell whether your calorie target is wrong or your execution is inconsistent",
      "description": "A stalled result does not automatically mean the target is wrong. Separate plan quality from execution quality first, then decide whether to hold, simplify, or review the calorie target.",
      "eyebrow": "Adjustments",
      "heroAsset": "ART-07",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "readTime": "7 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "hall-2012-energy-balance",
            "title": "Energy balance and its components: implications for body weight regulation",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "2012",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
            "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
          },
          {
            "id": "hall-guo-2017-body-weight-regulation",
            "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
            "publisher": "Gastroenterology",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
            "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
          },
          {
            "id": "burke-2011-self-monitoring-review",
            "title": "Self-monitoring in weight loss: a systematic review of the literature",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2011",
            "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
            "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
          },
          {
            "id": "burrows-2019-dietary-assessment-dlw-review",
            "title": "Validity of Dietary Assessment Methods When Compared to the Method of Doubly Labeled Water: A Systematic Review in Adults",
            "publisher": "Frontiers in Endocrinology",
            "year": "2019",
            "url": "https://pubmed.ncbi.nlm.nih.gov/31920966/",
            "supports": "Systematic-review evidence that common self-reported dietary methods can misreport energy intake relative to doubly labeled water, supporting cautious interpretation of incomplete or self-reported intake data."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "When progress looks wrong, there are at least two different problems that can produce the same symptom: the plan may be poorly matched to the goal, or the plan may be reasonable but not consistently represented by what was actually eaten and logged. Treating those as the same problem is one of the fastest ways to make a tracking plan harder than it needs to be.",
            "fitmacros separates plan quality from execution quality on purpose. Before asking whether calories should change, the more useful first question is whether the available food logs and weight trend are reliable enough to show what happened under the current target."
          ]
        },
        {
          "heading": "The same flat trend can mean different things",
          "paragraphs": [
            "Imagine two people both have a 2,200-calorie target and both see little movement in their weight trend. One averages about 2,200 kcal on well-logged days with strong coverage across the review window. The other has several unlogged dinners, a few partially logged weekends, and a logged average of 2,200 kcal only because some intake is missing. The scale result looks similar, but the evidence does not support the same diagnosis.",
            "In the first case, the target may deserve review if the trend remains inconsistent with the goal after enough reliable evidence accumulates. In the second, lowering the target would be premature because the actual intake pattern is still uncertain. A smaller number on the plan does not fix incomplete evidence about execution."
          ]
        },
        {
          "heading": "Define plan quality and execution quality separately",
          "paragraphs": [
            "Plan quality asks whether the active calorie target is a defensible starting point for the goal. That can depend on the original recommendation, current body weight, intended phase, prior response, and whether the user deliberately chose a manual target for a reason.",
            "Execution quality asks a different set of questions: was food logging complete enough to represent intake, were logged days reasonably close to the active target, were there repeatable patterns such as weekends or restaurant meals that consistently changed intake, and is the review window long enough to distinguish a pattern from noise?",
            "A good review keeps those two columns separate until the evidence supports joining them. If execution data is weak, the target cannot be judged confidently. If execution is strong and the trend remains clearly misaligned, then the target itself becomes a more plausible explanation."
          ]
        },
        {
          "heading": "Worked example: four plan-versus-execution cases",
          "paragraphs": [
            "Case 1 — reasonable plan, inconsistent execution: the target is 2,200 kcal, but reliably logged days average 2,400–2,500 kcal and several high-friction meals are often omitted. The useful action is to improve the execution workflow, not lower the target.",
            "Case 2 — questionable plan, consistent execution: the target is 2,200 kcal, intake is repeatedly close to that number, logging coverage is strong, and a mature weight trend moves in a direction that conflicts with the goal. This is the case where a target review becomes more defensible.",
            "Case 3 — reasonable plan, good execution: intake is close to target and the trend is broadly consistent with the goal. The decision is usually to hold the plan instead of trying to optimize a result that is already working.",
            "Case 4 — insufficient evidence: the target might be right or wrong, but too many days are missing and the weight data is sparse. “Not enough evidence yet” is the correct diagnosis. It is not a failure state; it is a signal to improve the next review window."
          ]
        },
        {
          "heading": "Decision framework: diagnose before changing calories",
          "paragraphs": [
            "Use the following order because each step determines whether the next one can be trusted."
          ],
          "bullets": [
            "Confirm the active target and whether it was recommended or manually chosen.",
            "Check logging coverage and identify obvious incomplete days before calculating an intake average.",
            "Compare actual logged intake with the active target on the days that are credible enough to interpret.",
            "Review the weight trend across a meaningful window using distributed weigh-ins rather than one or two scale readings.",
            "Ask whether a recent target change, travel, illness, training change, or other disruption makes the window unusually noisy.",
            "Only after those checks, decide whether the best next move is hold, simplify execution, gather more evidence, or review the target."
          ]
        },
        {
          "heading": "What would change the conclusion?",
          "paragraphs": [
            "A target that looks wrong under weak logging can look perfectly reasonable once the missing meals are captured. Conversely, a target that looks reasonable during a noisy first week can deserve review after several weeks of close execution and a persistent trend that conflicts with the goal.",
            "The conclusion can also change when the active plan changes. If a user moves from maintenance to a cut, or manually changes calories mid-month, the new target needs its own evidence window. Mixing results from different plans without historical context can make a sound target look inconsistent."
          ]
        },
        {
          "heading": "Common mistakes in plan-versus-execution reviews",
          "paragraphs": [
            "One common mistake is using the scale as the only judge of execution. A flat week does not prove the food target was followed. Another is using logged average intake as though it were total intake when several meals or days are missing. Dietary self-report research consistently shows that energy-intake reporting can contain substantial measurement error, so incomplete tracking should be interpreted carefully rather than converted into a precise energy-balance conclusion.",
            "A third mistake is responding to an execution problem with a harsher plan. If the current target already creates enough friction that weekends are regularly untracked or meals are repeatedly estimated after the fact, lowering calories can increase the gap between the written plan and real behavior."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Do not change calories because of a single high weigh-in, a few incomplete days, or one difficult weekend. Do not use an adjustment as punishment for eating above target. And do not treat a manually chosen plan as automatically wrong just because it differs from the calculator recommendation.",
            "If the review includes illness, medication changes, pregnancy, eating-disorder concerns, or another situation where nutrition needs may require individualized clinical judgment, app-based target adjustments are not an appropriate substitute for qualified professional care."
          ]
        },
        {
          "heading": "How fitmacros separates plan quality from execution quality",
          "paragraphs": [
            "fitmacros keeps the active target, daily execution, logging reliability, historical target context, and weight-trend evidence as separate inputs. Low logging coverage can reduce confidence or block stronger interpretation instead of forcing the engine to declare that the target failed.",
            "When execution is reliable enough to judge, the product can distinguish “the plan appears viable but execution is drifting” from “execution is close to plan but the outcome deserves review.” That distinction is more useful than a single adherence score because the corrective action depends on which side of the problem is actually weak."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Before changing a calorie target, identify whether the problem is the plan, the execution, or the evidence itself. A good target cannot compensate for incomplete execution, and stronger discipline cannot rescue a target that is clearly misaligned. The useful decision comes from separating those possibilities instead of reacting to the same surface symptom."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
              "label": "When to adjust your targets and when to stay the course"
            },
            {
              "path": "/articles/why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
              "label": "Why incomplete food logging should lower confidence, not count as failed adherence"
            },
            {
              "path": "/articles/what-observed-tdee-means-and-when-you-should-not-trust-it-yet",
              "label": "What observed TDEE means — and when you should not trust it yet"
            },
            {
              "path": "/articles/how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
              "label": "How to calculate your TDEE and why most calculators get it wrong"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-08",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-08"
      ],
      "title": "Why incomplete food logging should lower confidence, not count as failed adherence",
      "heading": "Why incomplete food logging should lower confidence, not count as failed adherence",
      "description": "An unlogged meal does not tell you how many calories were eaten. Missing data should reduce confidence about intake while remaining separate from the question of whether the logging habit itself was consistent.",
      "eyebrow": "Adherence",
      "heroAsset": "ART-08",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "readTime": "7 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "burke-2011-self-monitoring-review",
            "title": "Self-monitoring in weight loss: a systematic review of the literature",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2011",
            "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
            "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
          },
          {
            "id": "burke-2012-mhealth-self-monitoring",
            "title": "Using mHealth technology to enhance self-monitoring for weight loss: a randomized trial",
            "publisher": "American Journal of Preventive Medicine",
            "year": "2012",
            "url": "https://pubmed.ncbi.nlm.nih.gov/22704741/",
            "supports": "Use of electronic dietary self-monitoring and feedback as part of a longer-term behavioral intervention."
          },
          {
            "id": "burrows-2019-dietary-assessment-dlw-review",
            "title": "Validity of Dietary Assessment Methods When Compared to the Method of Doubly Labeled Water: A Systematic Review in Adults",
            "publisher": "Frontiers in Endocrinology",
            "year": "2019",
            "url": "https://pubmed.ncbi.nlm.nih.gov/31920966/",
            "supports": "Systematic-review evidence that common self-reported dietary methods can misreport energy intake relative to doubly labeled water, supporting cautious interpretation of incomplete or self-reported intake data."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "If Tuesday has no dinner logged, the app knows that Tuesday is incomplete. It does not know whether dinner was 400 kcal, 1,400 kcal, or skipped entirely. Turning that missing information into a confident calorie judgment creates false precision.",
            "A better model separates two questions: “How complete was the logging?” and “On the days we can reasonably evaluate, how close was intake to the active plan?” Missing data can legitimately reduce confidence in the second question without being treated as proof of overeating, undereating, or failed nutrition adherence."
          ]
        },
        {
          "heading": "Logging adherence and nutrition adherence are not the same thing",
          "paragraphs": [
            "Logging adherence describes whether the tracking behavior happened. If seven days were available and only four had credible food records, logging coverage is limited. That is a real behavioral observation and can be useful because it tells you how much of the period is visible.",
            "Nutrition adherence describes how actual intake compared with the active calorie or macro target. That question requires enough intake data to represent what was eaten. If a day is missing, the app can say the day was not logged; it cannot honestly say the person ate below target, above target, or exactly on target.",
            "Keeping these concepts separate prevents a common analytical error: using absence of data as if it were a measured zero."
          ]
        },
        {
          "heading": "Why self-reported intake deserves an uncertainty label",
          "paragraphs": [
            "Food tracking is useful, but it is still self-reported dietary data. Reviews comparing common dietary-assessment methods with doubly labeled water show that reported energy intake can differ materially from independently measured expenditure, and the size of the error varies between people and methods. That does not make tracking useless; it means the data should be interpreted with its limitations visible.",
            "In a consumer tracker, incomplete logging adds another layer of uncertainty on top of normal portion, recipe, label, and memory error. The appropriate response is not to pretend the missing intake can be reconstructed perfectly. It is to lower confidence in conclusions that depend on total intake."
          ]
        },
        {
          "heading": "Worked example: a seven-day week with two missing evenings",
          "paragraphs": [
            "Suppose the active target is 2,100 kcal. Five days are logged carefully and average 2,080 kcal. On two days, breakfast and lunch are logged but dinner is missing. If those partial days are treated as complete, the weekly average might appear artificially low and create the false impression that the target was followed with a large deficit.",
            "A more defensible interpretation is: five days provide usable intake evidence, two days are incomplete, and overall coverage is not strong enough to estimate the true seven-day average confidently. The tracker can still identify that the logging workflow broke on two evenings and help simplify that part of the routine. It should not turn the missing dinners into a nutrition verdict."
          ]
        },
        {
          "heading": "Decision framework: what incomplete data can and cannot tell you",
          "paragraphs": [
            "Use missing data to decide how much confidence the analysis deserves, then separate the conclusions that remain valid from those that do not."
          ],
          "bullets": [
            "You can conclude that logging coverage was incomplete when meals or days are missing.",
            "You can often identify where the logging workflow failed — for example, restaurant dinners or weekends — if the pattern repeats.",
            "You can evaluate calorie or macro alignment on sufficiently complete logged days.",
            "You cannot assume unlogged intake was zero or infer a precise weekly calorie average from partial days.",
            "You should not use incomplete intake data alone to justify an observed-TDEE estimate or a calorie-target change."
          ]
        },
        {
          "heading": "What would change the conclusion?",
          "paragraphs": [
            "The interpretation becomes stronger when the missing days are backfilled accurately or when a later review window has consistently complete logs. If the previously missing dinners turn out to be close to target, the plan may look more viable than the partial data suggested. If they are repeatedly much higher than target, the issue becomes an execution pattern rather than a target-calculation problem.",
            "Confidence can also improve without perfect logging. A tracker does not need laboratory-grade dietary measurement to be useful. It needs enough consistent, representative information that the conclusions are proportional to the data quality rather than more certain than the evidence allows."
          ]
        },
        {
          "heading": "Common mistakes with missing food logs",
          "paragraphs": [
            "The most damaging mistake is treating an empty day as a zero-calorie day. Another is averaging complete and partial days together without flagging the difference. A third is lowering calories because the scale did not respond as expected even though the intake record is too incomplete to show whether the target was actually executed.",
            "There is also a behavioral mistake: trying to recover from a missed day by reconstructing every ingredient from memory with false precision. When a reasonable estimate is possible, use it. When it is not, mark the uncertainty and focus on making the next similar situation easier to log."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Do not make a strong calorie or metabolism conclusion from a window dominated by missing food logs. Do not punish the plan because the tracking record is incomplete, and do not label the person as non-adherent to nutrition when the actual intake is unknown.",
            "If tracking itself is becoming obsessive, distressing, or clinically inappropriate, the answer is not to demand more detailed logging. Nutrition tracking should remain a tool, and users with eating-disorder concerns or other situations requiring individualized care should seek qualified professional support."
          ]
        },
        {
          "heading": "How fitmacros handles logging reliability",
          "paragraphs": [
            "fitmacros measures logging coverage separately from logged-day calorie consistency. The engine also has a stricter range-level adherence view where missing days reduce the overall range score, but that score is not treated as proof of known intake on those missing days. Execution reliability is evaluated separately so weak coverage can block stronger conclusions.",
            "That distinction matters for guidance. A low-coverage window can still produce a useful message such as “logging is too sparse to judge the plan confidently” without pretending the app knows what happened nutritionally. Better evidence should increase confidence before it increases the strength of the recommendation."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Incomplete logging is information about data quality and about the logging habit. It is not a direct measurement of calorie adherence. Keep those concepts separate, improve the next evidence window, and reserve strong nutrition conclusions for periods where the intake record can actually support them."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
              "label": "How to tell whether your calorie target is wrong or your execution is inconsistent"
            },
            {
              "path": "/articles/why-most-macro-trackers-quit-in-week-three-and-how-to-not-be-one-of-them",
              "label": "Why most macro trackers quit in week three and how to not be one of them"
            },
            {
              "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
              "label": "When to adjust your targets and when to stay the course"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/how-to-read-a-weight-trend-without-overreacting-to-daily-scale-changes",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-09",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-09"
      ],
      "title": "How to read a weight trend without overreacting to daily scale changes",
      "heading": "How to read a weight trend without overreacting to daily scale changes",
      "description": "Daily scale weight is noisy. A useful trend comes from repeated measurements, consistent conditions, and enough time to separate short-term water and glycogen changes from a persistent direction.",
      "eyebrow": "Adjustments",
      "heroAsset": "ART-09",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "readTime": "7 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "hall-2012-energy-balance",
            "title": "Energy balance and its components: implications for body weight regulation",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "2012",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
            "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
          },
          {
            "id": "hall-guo-2017-body-weight-regulation",
            "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
            "publisher": "Gastroenterology",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
            "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
          },
          {
            "id": "self-weighing-2016-systematic-review",
            "title": "Self-weighing in weight management interventions: a systematic review of literature",
            "publisher": "Obesity Reviews",
            "year": "2016",
            "url": "https://pubmed.ncbi.nlm.nih.gov/26896865/",
            "supports": "Evidence on regular self-weighing as one component of weight-management interventions rather than a stand-alone diagnosis of progress."
          },
          {
            "id": "shiose-2022-glycogen-hydration-review",
            "title": "Muscle Glycogen Assessment and Relationship with Body Hydration Status: A Narrative Review",
            "publisher": "Nutrients",
            "year": "2022",
            "url": "https://pubmed.ncbi.nlm.nih.gov/36615811/",
            "supports": "Review of muscle glycogen and body-water relationships, supporting the caution that short-term scale changes can reflect glycogen-associated hydration changes rather than only body-fat change."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "A scale can be precise to 0.1 kg and still be a poor short-term measure of fat change. Body weight reflects more than body fat, so the number can move meaningfully from one morning to the next even when the underlying energy-balance direction has not changed.",
            "The useful question is therefore not “Did my weight go up today?” but “What direction is the weight pattern taking across enough comparable observations, and is the intake evidence strong enough to explain that pattern?”"
          ]
        },
        {
          "heading": "Why one weigh-in is weak evidence",
          "paragraphs": [
            "Scale weight includes body water, stored carbohydrate, gastrointestinal contents, and many other components in addition to fat mass. Research on glycogen and hydration shows that changes in carbohydrate storage are associated with changes in body water, which is one reason a higher-carbohydrate day can change scale weight without representing an equivalent change in body fat.",
            "Short-term energy-balance models also show that body-weight response is dynamic rather than a fixed conversion where every calorie surplus or deficit appears immediately on the scale. The practical consequence is simple: one morning can be real as a measurement and still be uninformative as a decision signal."
          ]
        },
        {
          "heading": "Use consistent conditions to reduce avoidable noise",
          "paragraphs": [
            "A trend is easier to interpret when measurements are taken under broadly similar conditions. For many people that means weighing at roughly the same time of day, using the same scale on the same surface, and avoiding comparisons between very different states such as a late-evening measurement after dinner and an early-morning measurement after using the bathroom.",
            "Consistency does not remove normal biological variation, and it does not make daily weighing mandatory. It simply reduces measurement noise so the remaining pattern is easier to read. If frequent weighing is stressful or inappropriate for you, a less frequent strategy may be better even if the statistical trend develops more slowly."
          ]
        },
        {
          "heading": "Worked example: the trend can fall while individual days rise",
          "paragraphs": [
            "Imagine a two-week sequence that starts around 82.0 kg. Several mornings read 82.1, 81.8, 82.2, 81.7, and 81.9 kg. The second week includes 81.8, 81.5, 81.9, 81.4, and 81.6 kg. There are upward days inside both weeks, but the center of the observations has shifted downward.",
            "Now imagine reacting to the 82.2 kg reading on day three by cutting calories immediately. That decision would have been based on the highest short-term point just before the broader pattern became clearer. Trend thinking is useful precisely because it prevents a single noisy observation from overriding the rest of the evidence."
          ]
        },
        {
          "heading": "Decision framework: read direction, maturity, and context",
          "paragraphs": [
            "A useful weight review asks more than whether the line slopes up or down."
          ],
          "bullets": [
            "Are there enough weigh-ins to see a pattern rather than a single comparison?",
            "Are measurements distributed across the review window instead of clustered into one or two days?",
            "Were the weigh-ins taken under reasonably comparable conditions?",
            "Did calorie targets, training, travel, carbohydrate intake, illness, or routine change substantially during the same window?",
            "Is food logging complete enough to compare the trend with actual intake?",
            "Does the observed direction persist long enough that it deserves a plan decision rather than simple observation?"
          ]
        },
        {
          "heading": "What would change the conclusion?",
          "paragraphs": [
            "A short upward run after travel, a high-sodium restaurant meal, or a large carbohydrate change may look different once several normal-routine measurements are added. A flat-looking trend may also change when sparse weigh-ins become more evenly distributed across the month.",
            "Conversely, if the same direction persists across repeated comparable measurements while intake data is reliable, the trend becomes harder to dismiss as noise. The point of waiting is not to avoid decisions forever; it is to let the evidence mature enough that the decision is about the pattern rather than the last number you saw."
          ]
        },
        {
          "heading": "Common mistakes when reading scale data",
          "paragraphs": [
            "The first mistake is comparing today only with yesterday. The second is cherry-picking the lowest or highest reading as the “real” weight. The third is changing calories every time the scale moves against the desired direction. A fourth is assuming a smooth trend should exist even when weigh-ins are sparse and taken under inconsistent conditions.",
            "Another mistake is turning a trend into a precise fat-loss calculation. Weight change contains multiple components, and simple energy-balance estimates require assumptions. A trend can be highly useful for direction without being precise enough to say exactly how much body fat changed in a short period."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Do not change the plan because of one unusual morning, a couple of post-travel readings, or a short window immediately after a large routine change. Do not force more frequent weighing if the process is creating distress or harmful behavior.",
            "Unexpected rapid weight changes, swelling, dehydration concerns, or other symptoms can be medical rather than a normal tracking problem. Those situations should not be diagnosed from a macro-tracking trend and may require appropriate clinical evaluation."
          ]
        },
        {
          "heading": "How fitmacros interprets weight evidence",
          "paragraphs": [
            "fitmacros uses distributed weight observations as one part of a broader evidence window. The observed-TDEE logic checks that enough weight entries exist, that the early and late parts of the window both contain measurements, and that enough time separates those observations before it treats the trend as mature evidence.",
            "The product then combines weight evidence with logging reliability and the active-plan context. A strong-looking trend with weak food data should not automatically trigger a calorie recommendation, and complete food logs with only one or two weights should not be treated as a mature metabolism estimate."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Use the scale as a repeated measurement tool, not a daily verdict. Consistent conditions and distributed observations make the trend more useful, while enough time and reliable food data make the interpretation more defensible. React to the pattern only after the pattern has had a chance to exist."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
              "label": "When to adjust your targets and when to stay the course"
            },
            {
              "path": "/articles/what-observed-tdee-means-and-when-you-should-not-trust-it-yet",
              "label": "What observed TDEE means — and when you should not trust it yet"
            },
            {
              "path": "/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
              "label": "How to tell whether your calorie target is wrong or your execution is inconsistent"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-10",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-10"
      ],
      "title": "Manual macro targets vs calculator recommendations: when each makes sense",
      "heading": "Manual macro targets vs calculator recommendations: when each makes sense",
      "description": "A calculator recommendation is a starting model. A manual target is a user-owned plan. The right choice depends on why the target exists, how defensible it is, and what evidence you plan to use to review it.",
      "eyebrow": "Planning phases",
      "heroAsset": "ART-10",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "readTime": "7 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "mifflin-1990-ree-equation",
            "title": "A new predictive equation for resting energy expenditure in healthy individuals",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "1990",
            "url": "https://pubmed.ncbi.nlm.nih.gov/2305711/",
            "supports": "Derivation of the Mifflin-St Jeor resting energy expenditure equation used as the fitmacros starting estimate."
          },
          {
            "id": "frankenfield-2005-rmr-equations",
            "title": "Comparison of predictive equations for resting metabolic rate in healthy nonobese and obese adults: a systematic review",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2005",
            "url": "https://pubmed.ncbi.nlm.nih.gov/15883556/",
            "supports": "Evidence that predictive resting-metabolic-rate equations are estimates with individual error, including comparative performance of Mifflin-St Jeor."
          },
          {
            "id": "morton-2018-protein-meta-analysis",
            "title": "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults",
            "publisher": "British Journal of Sports Medicine",
            "year": "2018",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28698222/",
            "supports": "Protein intake and resistance-training outcomes, including the pooled intake breakpoint reported in the meta-analysis."
          },
          {
            "id": "aragon-2017-diets-body-composition",
            "title": "International society of sports nutrition position stand: diets and body composition",
            "publisher": "Journal of the International Society of Sports Nutrition",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28630601/",
            "supports": "Dietary approaches to changing body composition and the importance of sustainable energy-balance strategies."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "A calculator can give you a coherent starting target when you do not already have a plan. It cannot know every reason you might intentionally choose a different target. A manual target may come from prior experience, a coach, sport requirements, food preference, a maintenance experiment, or simply a decision to prioritize a different macro split while keeping calories similar.",
            "The important distinction is ownership. fitmacros can calculate a recommendation and compare it with the active target, but it should not silently replace a deliberate manual plan just because the formula produces a different answer."
          ]
        },
        {
          "heading": "What a calculator recommendation is good for",
          "paragraphs": [
            "A recommendation is useful when you need a consistent starting point. fitmacros begins with profile information, estimates resting energy needs using Mifflin-St Jeor, applies an activity assumption, and derives a starting calorie and macro plan. That creates a defensible default without pretending the estimate is a direct measurement.",
            "Predictive equations have individual error, so their value is not that they are perfect. Their value is that they provide a transparent first hypothesis that can later be reviewed against real execution and trend evidence."
          ]
        },
        {
          "heading": "What a manual target is good for",
          "paragraphs": [
            "A manual target makes sense when there is a clear reason to own the plan directly. Maybe you are continuing a target that has already been working, following a qualified coach, keeping calories stable while changing macro distribution, or running a deliberate experiment that you want to evaluate over a defined period.",
            "Manual does not automatically mean better. It means the source of authority is the user or their chosen plan rather than the app recommendation. That makes documentation and later review more important, because the app should evaluate what was actually chosen rather than pretending the recommendation was active all along."
          ]
        },
        {
          "heading": "Worked example: same calories, different macro priorities",
          "paragraphs": [
            "Suppose the calculator recommends 2,300 kcal with 150 g protein, 270 g carbohydrate, and 70 g fat. A user may prefer 2,300 kcal with 170 g protein, 230 g carbohydrate, and about 78 g fat because higher protein fits their food preferences and resistance-training routine better. The calorie plan is similar, but the macro ownership is different.",
            "That manual split is not automatically more scientific than the recommendation, and the calculator is not automatically more correct. The useful questions are whether the totals are internally coherent, whether the plan is sustainable, whether the protein target is within a defensible evidence-informed range for the person’s context, and whether later execution supports keeping it."
          ]
        },
        {
          "heading": "Decision framework: recommendation or manual ownership?",
          "paragraphs": [
            "Choose the source of the target based on what information you already have and how you intend to review it."
          ],
          "bullets": [
            "Use the calculator recommendation when you need a transparent starting point and do not have a stronger existing plan.",
            "Use a manual target when you have a clear reason to preserve a different plan and understand that you are taking ownership of that choice.",
            "Keep calories and macros internally consistent rather than changing individual macros without noticing the calorie effect.",
            "Record meaningful target changes so past days can be evaluated against the plan that existed at the time.",
            "Review the active plan using actual execution and trend evidence rather than switching back and forth whenever the recommendation differs."
          ]
        },
        {
          "heading": "What would change the conclusion?",
          "paragraphs": [
            "A manual target that was reasonable when it was created can become less appropriate after a meaningful body-weight change, a new training phase, a different goal, or evidence that the plan is not producing the intended result despite consistent execution. A calculator recommendation can also become less persuasive when several weeks of reliable personal data support a different maintenance or phase target.",
            "The source of the target is therefore not permanent authority. Both calculator and manual plans should remain reviewable. What changes is who owns the decision and what evidence is required before replacing it."
          ]
        },
        {
          "heading": "Common mistakes with manual and recommended targets",
          "paragraphs": [
            "One mistake is assuming a formula is objective enough to override every real-world observation. Another is assuming a manual target is protected from review simply because it was chosen deliberately. A third is changing calories manually while leaving macro grams untouched even when the macro calories no longer match the intended total.",
            "It is also easy to compare historical adherence against today’s manual target after the plan has changed. That can rewrite the meaning of old days and make a successful prior phase look like poor adherence under the new target."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Do not replace a working manual plan solely because a calculator gives a different number, and do not ignore a clearly problematic plan simply because it is “user-owned.” Avoid repeated target switching when there has not been enough time or reliable execution to evaluate the current choice.",
            "Individualized medical nutrition needs, pregnancy, eating-disorder concerns, or other clinically significant situations are outside the role of a general calculator. A manual target in those contexts should not be treated as safer merely because it bypasses the app recommendation."
          ]
        },
        {
          "heading": "How fitmacros preserves target ownership",
          "paragraphs": [
            "fitmacros keeps the recommended target and the active target conceptually separate. The engine can identify that the active plan differs from the recommendation, use that difference as context, and later surface reasons to review the plan without silently applying a replacement.",
            "That separation also improves historical analysis. When a manual target becomes active, daily snapshots can preserve the plan that governed each day so later insights evaluate execution against the target that actually existed rather than today’s recommendation."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Use a calculator recommendation as a transparent starting model. Use a manual target when you have a clear reason to own a different plan. In both cases, keep the target reviewable, preserve its historical context, and let reliable execution and trend evidence determine whether the next change is justified."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
              "label": "How to calculate your TDEE and why most calculators get it wrong"
            },
            {
              "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
              "label": "When to adjust your targets and when to stay the course"
            },
            {
              "path": "/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
              "label": "How to tell whether your calorie target is wrong or your execution is inconsistent"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/what-observed-tdee-means-and-when-you-should-not-trust-it-yet",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-11",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-11"
      ],
      "title": "What observed TDEE means — and when you should not trust it yet",
      "heading": "What observed TDEE means — and when you should not trust it yet",
      "description": "Observed TDEE can personalize a formula with real tracking evidence, but only when intake and weight data are mature enough. Weak coverage should send the analysis back to the formula baseline, not create false precision.",
      "eyebrow": "Nutrition fundamentals",
      "heroAsset": "ART-11",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "readTime": "8 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "hall-2012-energy-balance",
            "title": "Energy balance and its components: implications for body weight regulation",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "2012",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
            "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
          },
          {
            "id": "hall-guo-2017-body-weight-regulation",
            "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
            "publisher": "Gastroenterology",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
            "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
          },
          {
            "id": "burrows-2019-dietary-assessment-dlw-review",
            "title": "Validity of Dietary Assessment Methods When Compared to the Method of Doubly Labeled Water: A Systematic Review in Adults",
            "publisher": "Frontiers in Endocrinology",
            "year": "2019",
            "url": "https://pubmed.ncbi.nlm.nih.gov/31920966/",
            "supports": "Systematic-review evidence that common self-reported dietary methods can misreport energy intake relative to doubly labeled water, supporting cautious interpretation of incomplete or self-reported intake data."
          },
          {
            "id": "self-weighing-2016-systematic-review",
            "title": "Self-weighing in weight management interventions: a systematic review of literature",
            "publisher": "Obesity Reviews",
            "year": "2016",
            "url": "https://pubmed.ncbi.nlm.nih.gov/26896865/",
            "supports": "Evidence on regular self-weighing as one component of weight-management interventions rather than a stand-alone diagnosis of progress."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "Formula TDEE estimates expenditure from profile information and an activity assumption. Observed TDEE tries to answer a more personal question: given the intake you recorded and the direction of body-weight change across a meaningful period, what level of daily expenditure appears broadly consistent with that evidence?",
            "That can be useful, but it is not a direct measurement of metabolism. It depends on self-reported intake, weight observations, time, and simplifying energy-balance assumptions. fitmacros therefore treats observed TDEE as guarded evidence rather than a number that automatically replaces the formula estimate."
          ]
        },
        {
          "heading": "The basic intuition behind observed TDEE",
          "paragraphs": [
            "If body weight is broadly stable across a mature period and average intake is reliably logged, average intake can provide evidence about the level of expenditure that was compatible with that period. If weight is trending down, expenditure would generally need to be higher than average intake; if weight is trending up, expenditure would generally be lower than average intake, subject to the limitations of the model and the data.",
            "This is an inference from energy balance, not a calorimetry measurement. Body composition changes are dynamic, intake records contain error, and short-term weight movement includes components other than body fat. The estimate is useful only when the uncertainty is treated as part of the result."
          ]
        },
        {
          "heading": "Worked example: stable trend versus incomplete evidence",
          "paragraphs": [
            "Consider a 21-day review where food is logged on nearly every day, the average recorded intake is about 2,450 kcal, and weight measurements are spread across the beginning, middle, and end of the period. If the weight trend is broadly stable, an observed estimate near the recorded intake may be a useful supporting clue that true maintenance is in that neighborhood.",
            "Now keep the same scale pattern but remove a third of the food logs, including several restaurant dinners. The observed estimate becomes much weaker because the average logged intake is no longer a credible representation of total intake. A stable scale cannot repair missing food data. The correct result may be “insufficient evidence,” even though the formula TDEE remains available as a starting baseline."
          ]
        },
        {
          "heading": "Why the weight window needs distribution, not just volume",
          "paragraphs": [
            "Ten weigh-ins taken during the first four days do not describe what happened across a three-week period. A useful observed-TDEE window needs observations on both sides of the period so the model can compare an early weight level with a later one.",
            "fitmacros therefore checks whether weight entries are distributed through the evidence window rather than simply counting how many exist. It also checks that enough time separates the early and late observations. The goal is to prevent a dense cluster of measurements from creating the appearance of a mature trend."
          ]
        },
        {
          "heading": "Decision framework: when observed TDEE earns more trust",
          "paragraphs": [
            "Observed TDEE becomes more useful when several conditions agree."
          ],
          "bullets": [
            "The review window is long enough to contain more than a few days of short-term noise.",
            "Enough days have credible food logs and logging coverage is strong enough to use average intake.",
            "Weight entries are numerous enough and distributed across the early and late parts of the window.",
            "The active target and historical context are known well enough to interpret execution through the period.",
            "There were no extreme target or physiology-context shifts that make one combined estimate misleading.",
            "The resulting estimate is physiologically plausible and consistent enough with the rest of the evidence to be used as supporting information."
          ]
        },
        {
          "heading": "What would change the conclusion?",
          "paragraphs": [
            "A weak observed estimate can become usable after a later window with better logging and more distributed weigh-ins. An apparently strong estimate can also lose relevance after a major body-weight change, a new training routine, a different activity pattern, or a calorie-target change that materially alters the evidence context.",
            "The formula estimate also remains useful when observed evidence is temporarily poor. That is not a step backward. A stable starting model is preferable to a personalized-looking number built from incomplete data."
          ]
        },
        {
          "heading": "Common mistakes with observed TDEE",
          "paragraphs": [
            "The first mistake is treating the number as a direct metabolic measurement. The second is calculating it from a short window with sparse weights. The third is trusting average logged intake when several days are partial or missing. The fourth is assuming the estimate should automatically become the new calorie target.",
            "Another mistake is reading a difference from formula TDEE as proof that the formula was “wrong.” Formula and observed estimates answer different questions. One is a starting prediction from profile data; the other is an inference from tracked behavior and weight change. Each has different failure modes."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Do not change calories based on observed TDEE when logging coverage is weak, weigh-ins are sparse, the window is too short, or recent changes make the evidence internally inconsistent. Do not use a seemingly precise estimate to justify aggressive calorie changes when the underlying inputs are noisy.",
            "Observed TDEE is also not a diagnostic tool for unexplained fatigue, rapid weight change, endocrine concerns, or other medical questions. Those situations require appropriate clinical evaluation rather than increasingly elaborate self-tracking arithmetic."
          ]
        },
        {
          "heading": "How fitmacros guards observed TDEE",
          "paragraphs": [
            "The current engine requires a mature evidence window, sufficient logged-day volume, adequate logging coverage, usable actual-intake reliability, enough weight entries, early and late weight representation, elapsed time between those windows, and a plausible final estimate. If those checks fail, observed TDEE remains unavailable and formula TDEE stays the effective baseline.",
            "Even when an observed estimate becomes available, fitmacros assigns confidence and limits how it can be used. It may become context or supporting evidence, and higher-confidence results can inform scenario planning, but observed TDEE cannot automatically override formula TDEE or trigger a target change by itself."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Observed TDEE is most useful when it makes the model more personal without pretending the data is perfect. Trust it more when intake coverage, weight distribution, time, and plausibility checks all support the same story. When they do not, returning to the formula baseline is a feature of the guardrail, not a failure of the system."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
              "label": "How to calculate your TDEE and why most calculators get it wrong"
            },
            {
              "path": "/articles/how-to-read-a-weight-trend-without-overreacting-to-daily-scale-changes",
              "label": "How to read a weight trend without overreacting to daily scale changes"
            },
            {
              "path": "/articles/why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
              "label": "Why incomplete food logging should lower confidence, not count as failed adherence"
            },
            {
              "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
              "label": "When to adjust your targets and when to stay the course"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/why-historical-targets-matter-when-reviewing-old-food-logs",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-12",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-12"
      ],
      "title": "Why historical targets matter when reviewing old food logs",
      "heading": "Why historical targets matter when reviewing old food logs",
      "description": "A past day should be judged against the target that was active on that day. Applying today’s calories and macros to old logs can rewrite the meaning of an earlier phase and create false adherence problems.",
      "eyebrow": "Planning phases",
      "heroAsset": "ART-12",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "readTime": "7 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "hall-2012-energy-balance",
            "title": "Energy balance and its components: implications for body weight regulation",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "2012",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
            "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
          },
          {
            "id": "burke-2011-self-monitoring-review",
            "title": "Self-monitoring in weight loss: a systematic review of the literature",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2011",
            "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
            "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "Tracking history only makes sense if the plan has history too. If you were eating against a 2,400-calorie maintenance target in June and later changed to a 2,050-calorie cut, a 2,300-calorie day from June should not suddenly be labeled 250 calories over target just because today’s plan is lower.",
            "fitmacros treats the target as part of the context of each day. Where historical target snapshots exist, old logs can be evaluated against the calorie and macro plan that actually governed them instead of being reinterpreted through the latest target."
          ]
        },
        {
          "heading": "Targets are time-dependent context",
          "paragraphs": [
            "A calorie or macro target is not a permanent property of a food log. It is a plan that applies during a particular period. Goals change, body weight changes, training phases change, and users may deliberately switch between recommended and manual targets.",
            "If the target changes but historical analysis keeps only the newest value, the app loses the ability to answer a basic question: “How closely did I follow the plan I had at the time?” That makes old adherence metrics less trustworthy even if the food entries themselves are perfectly preserved."
          ]
        },
        {
          "heading": "Worked example: a mid-month target change",
          "paragraphs": [
            "Suppose August 1–15 uses a 2,300-calorie target. On August 16, the user intentionally changes to 2,050 kcal. An August 10 intake of 2,250 kcal was 50 calories below the active plan. An August 20 intake of 2,250 kcal was 200 calories above the new plan.",
            "If a history screen later compares both days with the current 2,050-calorie target, August 10 is falsely rewritten from “slightly below target” to “200 calories over.” The food did not change. The target context did. A historical snapshot prevents that reinterpretation."
          ]
        },
        {
          "heading": "Calories are not the only target that can change",
          "paragraphs": [
            "The same problem applies to protein, carbohydrate, fat, and goal phase. A user may keep calories stable but raise protein and lower carbohydrate. A past day should be assessed against the macro split that existed then, not the split that exists now.",
            "Historical physiology context can matter too. When a product uses a current TDEE or profile estimate to interpret old behavior, later changes in weight or activity can make the historical comparison misleading. fitmacros therefore treats daily target and physiology snapshots as part of the context coverage for a range."
          ]
        },
        {
          "heading": "Decision framework: what to use when reviewing an old day",
          "paragraphs": [
            "A historical review should resolve context in this order."
          ],
          "bullets": [
            "Use the target snapshot attached to that day when it exists.",
            "Use the physiology or TDEE context attached to the day when the analysis depends on those values.",
            "If a historical snapshot is missing, make the fallback visible rather than pretending the original plan is known.",
            "Reduce confidence in range-level conclusions when a large share of days lack their original context.",
            "Do not compare days from different target phases as though one target governed the entire period."
          ]
        },
        {
          "heading": "What would change the conclusion?",
          "paragraphs": [
            "A day that looks poorly aligned under the current target may become well aligned once its historical target is restored. The reverse can also happen: a day that appears fine under a higher current maintenance target may have been meaningfully above a lower cut target at the time.",
            "Range-level conclusions can also change when the analysis is split around a target transition. Instead of asking whether the whole month averaged close to one target, it may be more informative to evaluate the first phase against its target and the second phase against the new one."
          ]
        },
        {
          "heading": "Common mistakes in historical review",
          "paragraphs": [
            "The most common mistake is applying today’s target retrospectively to every past day. Another is averaging a month across a major target change without preserving which days belonged to which plan. A third is assuming that missing historical target data can be reconstructed perfectly from memory.",
            "It is also easy to compare an old food log with a new calculator recommendation and conclude that the earlier plan was wrong. The recommendation may have changed because the profile, body weight, activity selection, or goal changed. Historical analysis should describe the plan that existed before judging whether it was effective."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Do not make a strong adherence or coaching judgment about an old period when most historical target context is missing. A fallback to today’s target may be necessary for display, but it should not be treated as equivalent to the original snapshot.",
            "Do not rewrite past targets simply to make the historical chart look cleaner. If the old plan was imperfect, preserving it is still more useful because it allows later review to distinguish what was planned from what actually happened."
          ]
        },
        {
          "heading": "How fitmacros preserves historical target context",
          "paragraphs": [
            "fitmacros daily context prefers the target snapshot stored with each day and falls back to the current active target only when a historical snapshot is unavailable. The engine also tracks target-snapshot coverage across a range, so missing context can reduce confidence instead of disappearing silently.",
            "Behavior analysis then uses those per-day targets for calorie and macro comparisons. This lets a range contain legitimate target changes without pretending every day shared the newest target. The result is a more honest separation between historical plan, historical execution, and today’s plan."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Food history without target history can rewrite the meaning of old days. Preserve the target that was active when the log was created, make fallbacks visible when that context is missing, and evaluate each phase against the plan that actually existed at the time."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense",
              "label": "Manual macro targets vs calculator recommendations: when each makes sense"
            },
            {
              "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
              "label": "When to adjust your targets and when to stay the course"
            },
            {
              "path": "/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
              "label": "How to tell whether your calorie target is wrong or your execution is inconsistent"
            },
            {
              "path": "/articles/cutting-vs-bulking-vs-maintenance-how-to-choose-and-how-long-to-stay",
              "label": "Cutting vs bulking vs maintenance: how to choose and how long to stay"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/plateau-water-weight-or-logging-noise-what-to-check-before-changing-calories",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-13",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-13"
      ],
      "title": "Plateau, water weight, or logging noise: what to check before changing calories",
      "heading": "Plateau, water weight, or logging noise: what to check before changing calories",
      "description": "A flat scale does not automatically mean your calorie target has stopped working. Check trend maturity, logging coverage, recent routine changes, and target execution before changing the plan.",
      "eyebrow": "Adjustments",
      "heroAsset": "ART-13",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "readTime": "7 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "hall-2012-energy-balance",
            "title": "Energy balance and its components: implications for body weight regulation",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "2012",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
            "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
          },
          {
            "id": "hall-guo-2017-body-weight-regulation",
            "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
            "publisher": "Gastroenterology",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
            "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
          },
          {
            "id": "shiose-2022-glycogen-hydration-review",
            "title": "Muscle Glycogen Assessment and Relationship with Body Hydration Status: A Narrative Review",
            "publisher": "Nutrients",
            "year": "2022",
            "url": "https://pubmed.ncbi.nlm.nih.gov/36615811/",
            "supports": "Review of muscle glycogen and body-water relationships, supporting the caution that short-term scale changes can reflect glycogen-associated hydration changes rather than only body-fat change."
          },
          {
            "id": "burrows-2019-dietary-assessment-dlw-review",
            "title": "Validity of Dietary Assessment Methods When Compared to the Method of Doubly Labeled Water: A Systematic Review in Adults",
            "publisher": "Frontiers in Endocrinology",
            "year": "2019",
            "url": "https://pubmed.ncbi.nlm.nih.gov/31920966/",
            "supports": "Systematic-review evidence that common self-reported dietary methods can misreport energy intake relative to doubly labeled water, supporting cautious interpretation of incomplete or self-reported intake data."
          },
          {
            "id": "self-weighing-2016-systematic-review",
            "title": "Self-weighing in weight management interventions: a systematic review of literature",
            "publisher": "Obesity Reviews",
            "year": "2016",
            "url": "https://pubmed.ncbi.nlm.nih.gov/26896865/",
            "supports": "Evidence on regular self-weighing as one component of weight-management interventions rather than a stand-alone diagnosis of progress."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "When progress appears to stall, the first job is not to cut more calories. It is to work out what the evidence can actually distinguish. A flat short-term scale trend can come from a real mismatch between intake and expenditure, incomplete food logging, ordinary water and glycogen variation, a recent change in routine, or simply a review window that is still too noisy.",
            "fitmacros treats a plateau as a diagnosis problem before it becomes an adjustment problem. The useful sequence is to verify the plan, verify the execution data, verify the weight evidence, and only then decide whether the target deserves to change."
          ]
        },
        {
          "heading": "Start by defining what you mean by a plateau",
          "paragraphs": [
            "A few unchanged scale readings are not enough to establish that a plan has stopped producing the intended result. Body weight moves with hydration, glycogen, gastrointestinal contents, recent meals, training stress, and other short-term factors. The energy-balance relationship is real, but the scale is a noisy observation of it rather than a direct daily readout of body-fat change.",
            "For tracking purposes, a plateau is more useful when it describes a mature trend that remains inconsistent with the intended direction despite a review window with credible food and weight data. That definition deliberately leaves room for uncertainty instead of turning every quiet week into a calorie cut."
          ]
        },
        {
          "heading": "Worked example: the same flat scale, three different explanations",
          "paragraphs": [
            "Case 1 — water-weight noise: a user follows the same plan but has several higher-sodium meals, harder training sessions, and fewer normal-morning weigh-ins. Body weight is flat or slightly higher for eight days. Because the window is short and the measurement conditions changed, the evidence does not yet support a target reduction.",
            "Case 2 — logging noise: another user shows a flat three-week trend, but weekend dinners and drinks are frequently incomplete. The logged average looks close to target only because some intake is missing. The scale may be telling the truth while the intake average is not complete enough to explain it.",
            "Case 3 — possible target mismatch: a third user has strong logging coverage, intake repeatedly close to the active target, distributed weigh-ins, no recent target change, and a mature trend that remains clearly inconsistent with the goal. This is the case where a target review becomes much more defensible."
          ]
        },
        {
          "heading": "Decision framework: check these four layers in order",
          "paragraphs": [
            "Changing calories is the last step in the diagnosis, not the first."
          ],
          "bullets": [
            "Plan context: confirm the active target, goal phase, and whether the target changed during the review window.",
            "Execution evidence: check whether food logging is complete enough that average intake is believable and whether intake was actually close to target.",
            "Weight evidence: use a trend built from distributed weigh-ins rather than one or two unusually high or low readings.",
            "Noise and disruption: identify travel, illness, training changes, unusual eating patterns, or other factors that make the window harder to interpret."
          ]
        },
        {
          "heading": "What would change the conclusion?",
          "paragraphs": [
            "Better logging can change a supposed plateau into an execution problem. More distributed weigh-ins can turn a flat-looking week into a downward longer trend. A new target introduced halfway through the window can mean the older data should not be treated as evidence about the new plan at all.",
            "The opposite can happen too. If the next two weeks preserve strong logging coverage and close target execution while the mature trend remains inconsistent with the goal, the case for reviewing the target becomes stronger. The conclusion should become more confident because the evidence improved, not because frustration increased."
          ]
        },
        {
          "heading": "Common mistakes before changing calories",
          "paragraphs": [
            "The first mistake is comparing one morning with another and calling the difference a plateau. The second is assuming unlogged food was not eaten. The third is mixing days from different target phases into one average. The fourth is responding to uncertainty by making several changes at once, such as reducing calories while adding large amounts of cardio and changing meal structure.",
            "Those responses make the next review harder to interpret. A small, controlled change after a reliable window produces more useful evidence than a dramatic reset made during a noisy one."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Hold the target when the review window is dominated by incomplete logs, sparse weigh-ins, a recent calorie change, travel, illness, unusually hard training, or other temporary disruption. Holding does not mean the target is proven correct. It means the evidence is not yet good enough to justify changing it confidently.",
            "Also avoid increasingly aggressive self-directed calorie reductions when symptoms, pregnancy, an eating disorder, medication effects, or another medical concern changes the nutrition question. Those situations require individualized professional guidance rather than a tighter app target."
          ]
        },
        {
          "heading": "How fitmacros distinguishes plateau from noise",
          "paragraphs": [
            "fitmacros combines historical target context, logging reliability, actual-versus-target execution, weight-trend maturity, and guarded observed-TDEE evidence. Weakness in one layer lowers confidence in the final interpretation instead of being silently ignored.",
            "That is why “gather more evidence” and “hold” are valid outcomes. The purpose of the review is not to manufacture a calorie adjustment. It is to decide whether the current evidence can distinguish a plan problem from execution or measurement noise."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Before changing calories, make sure the plateau is visible in a mature trend and that the intake data is complete enough to explain it. If the evidence is weak, improve the window. If execution is strong and the trend still conflicts with the goal, then review the target with a small, explainable change."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/how-to-read-a-weight-trend-without-overreacting-to-daily-scale-changes",
              "label": "How to read a weight trend without overreacting to daily scale changes"
            },
            {
              "path": "/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
              "label": "How to tell whether your calorie target is wrong or your execution is inconsistent"
            },
            {
              "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
              "label": "When to adjust your targets and when to stay the course"
            },
            {
              "path": "/articles/a-30-day-macro-review-what-to-look-at-before-changing-your-plan",
              "label": "A 30-day macro review: what to look at before changing your plan"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/protein-is-on-target-but-calories-are-not-how-macro-crowding-happens",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-14",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-14"
      ],
      "title": "Protein is on target but calories are not: how macro crowding happens",
      "heading": "Protein is on target but calories are not: how macro crowding happens",
      "description": "Hitting protein does not guarantee the full calorie plan is aligned. Fat and carbohydrate choices can crowd the remaining budget even when protein is exactly where you want it.",
      "eyebrow": "Macro tradeoffs",
      "heroAsset": "ART-14",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "readTime": "6 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "morton-2018-protein-meta-analysis",
            "title": "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults",
            "publisher": "British Journal of Sports Medicine",
            "year": "2018",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28698222/",
            "supports": "Protein intake and resistance-training outcomes, including the pooled intake breakpoint reported in the meta-analysis."
          },
          {
            "id": "helms-2014-protein-caloric-restriction",
            "title": "A systematic review of dietary protein during caloric restriction in resistance trained lean athletes: a case for higher intakes",
            "publisher": "International Journal of Sport Nutrition and Exercise Metabolism",
            "year": "2014",
            "url": "https://pubmed.ncbi.nlm.nih.gov/24092765/",
            "supports": "Higher protein considerations during energy restriction in lean, resistance-trained athletes."
          },
          {
            "id": "aragon-2017-diets-body-composition",
            "title": "International society of sports nutrition position stand: diets and body composition",
            "publisher": "Journal of the International Society of Sports Nutrition",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28630601/",
            "supports": "Dietary approaches to changing body composition and the importance of sustainable energy-balance strategies."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "Protein can be on target while the overall calorie plan is still crowded. That is not a contradiction. Protein, carbohydrate, and fat all contribute energy, and the remaining calorie budget depends on the combination of all three rather than on whether one macro is perfect.",
            "The practical fix is not to treat protein as the only success metric. Keep protein as an anchor when it is appropriate for the plan, then look at which foods and portions are consuming the remaining calories and whether the tradeoff matches your preferences and goal."
          ]
        },
        {
          "heading": "Why macro crowding happens",
          "paragraphs": [
            "Protein, carbohydrate, and fat all contribute energy. That means a meal can deliver an appropriate amount of protein while also carrying enough added fat, carbohydrate, or both to use a large share of the day’s calorie target.",
            "Crowding is not evidence that fat or carbohydrate is inherently bad. It simply describes a planning constraint: once one combination of foods uses the available calories, there is less room for later meals. The useful question is whether the distribution supports the foods, training, hunger, and flexibility you actually want."
          ]
        },
        {
          "heading": "Worked example: protein is perfect, but the remaining budget disappears",
          "paragraphs": [
            "Suppose the active plan is 2,100 kcal with 150 g protein. By late afternoon, a user has logged 120 g protein and 1,750 kcal. Protein is progressing well, but only 350 kcal remain for dinner and the final 30 g protein. A lean protein serving can fit, but a restaurant meal with oil, sauce, bread, or a large carbohydrate side may push calories well beyond the plan.",
            "Now compare a different day at the same protein intake. The user reaches 120 g protein on 1,400 kcal by choosing a leaner protein source at lunch and a smaller added-fat portion. The remaining 700 kcal creates much more flexibility for dinner. Protein did not change; the surrounding macro and food choices changed the available space."
          ]
        },
        {
          "heading": "Decision framework: find the crowded macro instead of blaming the last meal",
          "paragraphs": [
            "When calories are running ahead of plan, review the day from the largest structural contributors rather than automatically cutting the final meal."
          ],
          "bullets": [
            "Check whether protein is already close to target and whether additional protein is actually necessary.",
            "Look for energy-dense added fats such as oils, dressings, cheese, nut butters, or large portions of higher-fat protein foods.",
            "Check carbohydrate portions that may be larger than intended, especially when several starches, drinks, snacks, or desserts stack together.",
            "Identify foods that combine substantial fat and carbohydrate, because they can consume calories quickly without looking unusually large by volume.",
            "Choose the smallest substitution or portion change that creates the flexibility you need rather than redesigning the entire day."
          ]
        },
        {
          "heading": "What would change the conclusion?",
          "paragraphs": [
            "If the calorie target itself is too low for the intended goal or was manually chosen for reasons the current review has not considered, the issue may not be crowding at all. The same meal pattern can look crowded under one plan and completely reasonable under another.",
            "The conclusion also changes when the user deliberately prioritizes a higher-fat or higher-carbohydrate pattern. Macro distribution can vary while total calories and protein remain appropriate. The point is not to force one ideal split; it is to make the tradeoff visible so the active plan is internally coherent and sustainable."
          ]
        },
        {
          "heading": "Common mistakes when protein is the only number you watch",
          "paragraphs": [
            "One mistake is assuming that a high-protein label makes a food automatically easy to fit. Another is repeatedly adding protein snacks after the protein target is already effectively covered. A third is treating the final meal as the problem when breakfast, lunch, sauces, and snacks already consumed most of the calorie budget.",
            "It is also easy to respond by pushing fat or carbohydrate extremely low. That is not required to solve ordinary crowding. In many cases, a modest portion adjustment or leaner swap in one meal creates enough space without making the plan rigid."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Do not redesign macros around a single unusual meal or social event. Look for repeatable patterns across normal days. If the apparent crowding is caused by incomplete or inaccurate logging, improve the entries before drawing conclusions from the remaining budget.",
            "If nutrition needs are affected by a medical condition, pregnancy, an eating disorder, or another clinical situation, generalized macro tradeoff guidance is not a substitute for individualized professional advice."
          ]
        },
        {
          "heading": "How fitmacros interprets macro tradeoffs",
          "paragraphs": [
            "fitmacros keeps calorie and macro targets visible together so one successful macro does not hide a conflicting full-day pattern. Guidance can recognize that protein is on target while calories are high, then look at the remaining fat and carbohydrate budget instead of simply praising the protein result.",
            "The product also respects manual target ownership. If a user intentionally chose a different macro split, the job is to evaluate execution against that active plan and explain the tradeoff rather than silently replacing it with the calculator recommendation."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Protein is an anchor, not the whole plan. When calories are crowded, keep the useful protein structure and look at the foods, portions, and macro combinations consuming the remaining budget. Small changes usually preserve more flexibility than rebuilding the day around one number."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/how-much-protein-do-you-actually-need-per-day",
              "label": "How much protein do you actually need per day"
            },
            {
              "path": "/articles/meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
              "label": "Meal prep for macro tracking: the approach that actually saves time"
            },
            {
              "path": "/articles/how-to-build-repeat-meals-without-eating-the-exact-same-thing-every-day",
              "label": "How to build repeat meals without eating the exact same thing every day"
            },
            {
              "path": "/articles/manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense",
              "label": "Manual macro targets vs calculator recommendations: when each makes sense"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/how-to-build-repeat-meals-without-eating-the-exact-same-thing-every-day",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-15",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-15"
      ],
      "title": "How to build repeat meals without eating the exact same thing every day",
      "heading": "How to build repeat meals without eating the exact same thing every day",
      "description": "Repeat meals work best as templates, not identical plates. Keep a stable protein anchor and swap compatible carbohydrate, fat, produce, and flavor modules around it.",
      "eyebrow": "Meal systems",
      "heroAsset": "ART-15",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "readTime": "6 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "ducrot-2017-meal-planning",
            "title": "Meal planning is associated with food variety, diet quality and body weight status in a large sample of French adults",
            "publisher": "International Journal of Behavioral Nutrition and Physical Activity",
            "year": "2017",
            "url": "https://pubmed.ncbi.nlm.nih.gov/28153017/",
            "supports": "Observational evidence linking meal planning with food variety and diet quality; association does not establish causation."
          },
          {
            "id": "burke-2011-self-monitoring-review",
            "title": "Self-monitoring in weight loss: a systematic review of the literature",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2011",
            "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
            "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
          },
          {
            "id": "burke-2012-mhealth-self-monitoring",
            "title": "Using mHealth technology to enhance self-monitoring for weight loss: a randomized trial",
            "publisher": "American Journal of Preventive Medicine",
            "year": "2012",
            "url": "https://pubmed.ncbi.nlm.nih.gov/22704741/",
            "supports": "Use of electronic dietary self-monitoring and feedback as part of a longer-term behavioral intervention."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "A repeat meal does not need to mean eating the same recipe every day. The more useful model is a template: keep the parts that make logging and planning easy, then swap compatible ingredients inside known calorie and macro ranges.",
            "This approach reduces decision friction without demanding food monotony. It also makes the tracking data easier to interpret because the structure stays familiar even when the exact foods change."
          ]
        },
        {
          "heading": "Build the template around a protein anchor",
          "paragraphs": [
            "Start with a protein source whose portion is easy to repeat: chicken, fish, lean meat, tofu, Greek yogurt, eggs plus egg whites, or another food that fits the user’s diet and preferences. The anchor does not have to be identical every day; it needs a predictable role in the meal.",
            "Then add modules around it: a carbohydrate base, a fat source, vegetables or fruit, and flavor components. The template becomes “protein + carbohydrate + produce + optional fat” rather than “the same chicken-and-rice container forever.”"
          ]
        },
        {
          "heading": "Worked example: one lunch template, four different meals",
          "paragraphs": [
            "Imagine a lunch template designed around roughly 35–45 g protein. Version one uses grilled chicken, rice, vegetables, and a measured sauce. Version two swaps rice for potatoes. Version three uses a lean beef portion with a smaller added-fat allowance. Version four uses tofu or another plant protein and adjusts the supporting portions to keep the meal in a similar calorie range.",
            "The meals are not nutritionally identical, and they do not need to be. The value is that the user already knows the approximate role of each component. When one swap adds more fat, another module can become smaller. When the protein source is leaner, there may be more room for sauce, avocado, or another preference."
          ]
        },
        {
          "heading": "Decision framework: choose modules by the gap you need to fill",
          "paragraphs": [
            "Use the remaining daily targets to decide which version of the template fits best."
          ],
          "bullets": [
            "If protein is low, choose the higher-protein anchor before adding extra snacks later.",
            "If calories are tight but protein still needs attention, prefer a leaner anchor and lighter added-fat module.",
            "If training or preference calls for more carbohydrate, increase the carbohydrate module while keeping the rest of the meal predictable.",
            "If the day has room for more fat, use the richer sauce, cheese, nuts, avocado, or cooking fat you actually enjoy rather than treating those foods as mistakes.",
            "If the remaining budget is already crowded, simplify the meal instead of trying to make every module large at once."
          ]
        },
        {
          "heading": "What would change the conclusion?",
          "paragraphs": [
            "A template should change when the active targets change, when the meal no longer fits the user’s routine, or when repeated use creates boredom that makes the system harder to maintain. Consistency is useful only while the template continues to reduce friction.",
            "It should also change when portion assumptions prove unreliable. If restaurant versions, sauces, or batch recipes vary widely, a supposedly repeatable meal may need more precise entries or a narrower set of components before its saved values are trustworthy."
          ]
        },
        {
          "heading": "Common mistakes that turn repeat meals into rigidity",
          "paragraphs": [
            "The first mistake is freezing every ingredient because one version happened to fit once. The second is saving a meal before its portions are stable, then reusing inaccurate nutrition repeatedly. The third is preparing a full week of identical food even when the user already knows boredom will make later meals less appealing.",
            "Another mistake is creating too many templates. If breakfast has twelve nearly identical saved versions, the system becomes another decision burden. A small number of dependable templates with clear swap rules is easier to use and maintain."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Do not force repeat meals when variety is important to the user or when social, cultural, family, or work routines make fixed templates unrealistic. The goal is to reduce friction, not to standardize eating for its own sake.",
            "Also avoid treating a saved meal as nutritionally exact when the underlying ingredients or portions change materially. A template is useful because it is close enough to the real meal to support decisions; once the gap becomes large, update the entry."
          ]
        },
        {
          "heading": "How fitmacros supports repeat meals without requiring repetition",
          "paragraphs": [
            "fitmacros meal templates are designed to make known structures reusable. A user can save the meals that actually recur, adjust portions or components when needed, and use the resulting pattern to make logging faster without pretending every meal must be identical.",
            "That supports the broader fitmacros execution philosophy: reduce avoidable friction so the data becomes more complete, then use the better data to make calmer decisions about targets and trends."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Build repeat meals as flexible templates: a stable anchor, a few swappable modules, and portions you can update when the day calls for something different. The best repeat meal is not the one you can copy forever; it is the one that stays easy enough to use and accurate enough to trust."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
              "label": "Meal prep for macro tracking: the approach that actually saves time"
            },
            {
              "path": "/articles/how-much-protein-do-you-actually-need-per-day",
              "label": "How much protein do you actually need per day"
            },
            {
              "path": "/articles/protein-is-on-target-but-calories-are-not-how-macro-crowding-happens",
              "label": "Protein is on target but calories are not: how macro crowding happens"
            },
            {
              "path": "/articles/why-most-macro-trackers-quit-in-week-three-and-how-to-not-be-one-of-them",
              "label": "Why most macro trackers quit in week three and how to not be one of them"
            }
          ]
        }
      ]
    },
    {
      "path": "/articles/a-30-day-macro-review-what-to-look-at-before-changing-your-plan",
      "phase": "P05",
      "template": "article",
      "disposition": "P05 retain; ART-16",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "ART-16"
      ],
      "title": "A 30-day macro review: what to look at before changing your plan",
      "heading": "A 30-day macro review: what to look at before changing your plan",
      "description": "A useful 30-day review looks at coverage, actual intake, weight trend, recurring execution patterns, and target changes before deciding what the next plan should be.",
      "eyebrow": "Review windows",
      "heroAsset": "ART-16",
      "articleMeta": {
        "publisher": "fitmacros",
        "publishedAt": "2026-08-24",
        "updatedAt": "2026-08-24",
        "readTime": "8 min read",
        "methodologyKey": "fitmacros-nutrition-guidance",
        "methodology": {
          "label": "fitmacros content methodology",
          "href": "/methodology",
          "disclaimer": "Educational information only. It is not medical advice, diagnosis, or treatment, and individual nutrition needs can vary.",
          "sourceNote": "References support the evidence background for the guide. fitmacros-specific workflow rules and decision guardrails are product methodology unless a source explicitly supports a threshold."
        },
        "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
        "sourceReferences": [
          {
            "id": "hall-2012-energy-balance",
            "title": "Energy balance and its components: implications for body weight regulation",
            "publisher": "The American Journal of Clinical Nutrition",
            "year": "2012",
            "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
            "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
          },
          {
            "id": "burke-2011-self-monitoring-review",
            "title": "Self-monitoring in weight loss: a systematic review of the literature",
            "publisher": "Journal of the American Dietetic Association",
            "year": "2011",
            "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
            "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
          },
          {
            "id": "burrows-2019-dietary-assessment-dlw-review",
            "title": "Validity of Dietary Assessment Methods When Compared to the Method of Doubly Labeled Water: A Systematic Review in Adults",
            "publisher": "Frontiers in Endocrinology",
            "year": "2019",
            "url": "https://pubmed.ncbi.nlm.nih.gov/31920966/",
            "supports": "Systematic-review evidence that common self-reported dietary methods can misreport energy intake relative to doubly labeled water, supporting cautious interpretation of incomplete or self-reported intake data."
          },
          {
            "id": "self-weighing-2016-systematic-review",
            "title": "Self-weighing in weight management interventions: a systematic review of literature",
            "publisher": "Obesity Reviews",
            "year": "2016",
            "url": "https://pubmed.ncbi.nlm.nih.gov/26896865/",
            "supports": "Evidence on regular self-weighing as one component of weight-management interventions rather than a stand-alone diagnosis of progress."
          }
        ]
      },
      "sections": [
        {
          "heading": "Introduction",
          "paragraphs": [
            "A 30-day review should not be a scorecard that compresses a month into one adherence percentage. Its job is to reconstruct what plan was active, how completely execution was observed, what the weight trend actually did, and which patterns repeated often enough to matter.",
            "Thirty days is a practical review window for fitmacros, not a claim that every physiology or coaching decision needs exactly one month. The useful part is the structure: enough time to see recurring behavior while preserving day-level context and uncertainty."
          ]
        },
        {
          "heading": "Step 1: establish coverage before judging outcomes",
          "paragraphs": [
            "Start with the evidence you actually have. How many days contain reasonably complete food logs? Are missing days random, or do they cluster around weekends, travel, restaurant meals, or other high-friction situations? How many useful weigh-ins are distributed through the month?",
            "Coverage is not the same as adherence. An unlogged Saturday should not automatically count as a failed calorie day because the intake is unknown. But it should reduce confidence in claims about the month’s average intake. A good review makes that uncertainty visible before calculating a conclusion."
          ]
        },
        {
          "heading": "Step 2: reconstruct the plan that was active on each day",
          "paragraphs": [
            "A 30-day window can contain more than one plan. Calories may change mid-month, a macro split may be edited, or the user may move from a cut into maintenance. Historical target snapshots prevent the later plan from rewriting the meaning of earlier days.",
            "If target context is missing for part of the month, note the fallback instead of pretending every comparison is equally reliable. Range-level interpretation should become more cautious as historical context coverage declines."
          ]
        },
        {
          "heading": "Worked example: one month, two very different stories",
          "paragraphs": [
            "User A has 27 credible food-log days, 18 distributed weigh-ins, and one stable 2,200-calorie target across the month. Average intake on credible days is close to target, but the mature weight trend is broadly flat despite a planned loss phase. That pattern supports a target review more strongly than a short noisy week would.",
            "User B also has a flat monthly scale result, but only 16 days have credible food logs and most missing days are weekends. The logged average is near target, yet the intake evidence is incomplete in a systematic part of the routine. The useful next action is to improve weekend coverage and execution before assuming the calorie target is wrong."
          ]
        },
        {
          "heading": "Step 3: separate averages from recurring patterns",
          "paragraphs": [
            "Averages are helpful, but they can hide the behavior that created them. A month can average close to target while weekdays are consistently low and weekends consistently high. Protein can average well while several low-protein days repeatedly create the same dinner-time catch-up problem.",
            "Look for repeatable structure: which days are hardest to log, which meals crowd calories, whether protein is routinely left until late, whether travel disrupts the plan, and whether saved meals or templates make some days much easier than others. Those patterns often suggest a smaller operational fix than changing the target itself."
          ]
        },
        {
          "heading": "Decision framework: what should the next 30 days change?",
          "paragraphs": [
            "Choose the next action based on the weakest link in the evidence chain."
          ],
          "bullets": [
            "If coverage is weak, improve logging reliability before making a strong target judgment.",
            "If coverage is strong but execution is consistently away from target, simplify the plan or address the recurring execution pattern first.",
            "If execution is strong and the mature trend is inconsistent with the intended goal, review the calorie target or other plan assumptions.",
            "If the trend is aligned with the goal and the plan is sustainable, hold rather than changing something merely because a review date arrived.",
            "If the month contains a major target transition, evaluate the phases separately instead of forcing one average across both."
          ]
        },
        {
          "heading": "What would change the conclusion?",
          "paragraphs": [
            "A conclusion built from 16 logged days can change substantially when the next month has 28. A target that looks ineffective can look reasonable once unlogged weekend intake becomes visible. A seemingly stable month can also reveal a real mismatch when better weigh-in distribution removes the ambiguity created by a few isolated measurements.",
            "The conclusion should also change when the goal changes. A maintenance month should not be judged with the same expected trend as a loss phase, and an old cut target should not remain the reference after the user deliberately moves to maintenance."
          ]
        },
        {
          "heading": "Common mistakes in a monthly review",
          "paragraphs": [
            "One mistake is turning the entire month into a single adherence score without showing coverage. Another is using today’s targets for all historical days. A third is reacting to the last week more strongly than the rest of the month because it is easiest to remember.",
            "It is also easy to leave the review with too many changes. If the evidence points to one recurring problem, such as incomplete weekend logging or calorie crowding at dinner, fix that first. Multiple simultaneous changes reduce the value of the next review because the cause of any improvement becomes harder to identify."
          ]
        },
        {
          "heading": "When not to act",
          "paragraphs": [
            "Do not change the plan simply because 30 calendar days have passed. If the month contains illness, travel, sparse data, a recent target change, or another major disruption, the most responsible conclusion may be that the window is not comparable enough to support a confident adjustment.",
            "And do not turn an app review into medical interpretation. Significant symptoms, pregnancy, eating-disorder concerns, medication effects, or other clinical circumstances require individualized professional input rather than increasingly specific self-directed calorie changes."
          ]
        },
        {
          "heading": "How fitmacros approaches a 30-day review",
          "paragraphs": [
            "fitmacros is designed to preserve the layers that make a range interpretable: historical target context, logging coverage, actual-versus-target execution, recurring behavior patterns, weight-trend maturity, and guarded physiology evidence. The review should tell you which layer is strong and which remains uncertain.",
            "The product therefore treats “hold,” “improve evidence,” “fix execution,” and “review the target” as different valid outcomes. A useful monthly review narrows the next decision; it does not force the same recommendation every time."
          ]
        },
        {
          "heading": "Takeaway",
          "paragraphs": [
            "Use a 30-day review to understand the month before trying to optimize it. Verify coverage, reconstruct the historical plan, separate execution from target quality, read the trend in context, and change only the part of the system that the evidence actually points to."
          ]
        },
        {
          "heading": "Related reading",
          "paragraphs": [],
          "links": [
            {
              "path": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
              "label": "When to adjust your targets and when to stay the course"
            },
            {
              "path": "/articles/plateau-water-weight-or-logging-noise-what-to-check-before-changing-calories",
              "label": "Plateau, water weight, or logging noise: what to check before changing calories"
            },
            {
              "path": "/articles/why-historical-targets-matter-when-reviewing-old-food-logs",
              "label": "Why historical targets matter when reviewing old food logs"
            },
            {
              "path": "/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
              "label": "How to tell whether your calorie target is wrong or your execution is inconsistent"
            }
          ]
        }
      ]
    },
    {
      "path": "/faq",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain noindex",
      "status": "ready",
      "required": true,
      "indexable": false,
      "title": "Frequently Asked Questions",
      "heading": "Frequently Asked Questions",
      "description": "Quick answers about the illustrated product and the Release 1 information currently available.",
      "eyebrow": "FITMACROS",
      "sections": [
        {
          "heading": "What is fitmacros?",
          "paragraphs": [
            "A nutrition tracking product designed around everyday logging, macro clarity and reusable personal food records."
          ]
        },
        {
          "heading": "How do I record food?",
          "paragraphs": [
            "Explore the source-checked guide for a first entry."
          ],
          "links": [
            {
              "path": "/support/getting-started",
              "label": "Log your first meal"
            }
          ]
        },
        {
          "heading": "What does a missing nutrient mean?",
          "paragraphs": [
            "A missing value is unknown, not necessarily zero."
          ],
          "links": [
            {
              "path": "/support/unknown-vs-zero",
              "label": "Unknown versus zero"
            }
          ]
        },
        {
          "heading": "Is Auto-Log or a health integration available?",
          "paragraphs": [
            "These features are planned for Release 1; setup and availability are not verified."
          ],
          "links": [
            {
              "path": "/integrations",
              "label": "Integrations"
            },
            {
              "path": "/features/auto-log",
              "label": "Auto-Log"
            }
          ]
        },
        {
          "heading": "Where are the prices?",
          "paragraphs": [
            "Pricing and store availability have not been announced."
          ],
          "links": [
            {
              "path": "/pricing",
              "label": "Pricing & availability"
            }
          ]
        },
        {
          "heading": "More help",
          "paragraphs": [
            "The website does not collect support requests or health data."
          ],
          "links": [
            {
              "path": "/contact",
              "label": "Contact fitmacros"
            }
          ]
        }
      ]
    },
    {
      "path": "/troubleshooting",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain noindex",
      "status": "ready",
      "required": true,
      "indexable": false,
      "title": "Troubleshooting",
      "heading": "Troubleshooting",
      "description": "Practical first checks for the current source-based help topics.",
      "eyebrow": "FITMACROS",
      "sections": [
        {
          "heading": "Cannot find a food",
          "paragraphs": [
            "Try a shorter food name and check All rather than a filtered saved list. Review any matching record before logging."
          ],
          "links": [
            {
              "path": "/support/search-food",
              "label": "Find a food"
            }
          ]
        },
        {
          "heading": "The portion does not look right",
          "paragraphs": [
            "Check weight or volume and the serving count in Edit Portion."
          ],
          "links": [
            {
              "path": "/support/portions-and-serving",
              "label": "Review weight and servings"
            }
          ]
        },
        {
          "heading": "An entry did not save",
          "paragraphs": [
            "The source retains the review on a storage failure and presents a retry message. Confirm the intended day and meal and retry only when the error is shown."
          ]
        },
        {
          "heading": "A nutrient is missing",
          "paragraphs": [
            "A blank or unknown value is not a measured zero."
          ],
          "links": [
            {
              "path": "/support/unknown-vs-zero",
              "label": "Unknown versus zero"
            },
            {
              "path": "/support",
              "label": "Support Center"
            }
          ]
        },
        {
          "heading": "More help",
          "paragraphs": [
            "The website does not collect support requests or health data."
          ],
          "links": [
            {
              "path": "/contact",
              "label": "Contact fitmacros"
            }
          ]
        }
      ]
    },
    {
      "path": "/status",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain noindex",
      "status": "ready",
      "required": true,
      "indexable": false,
      "title": "Service status",
      "heading": "Service status",
      "description": "This website does not provide automated service monitoring.",
      "eyebrow": "FITMACROS",
      "sections": [
        {
          "heading": "Current information",
          "paragraphs": [
            "No live incident or uptime status is asserted here. This description was reviewed against the existing public route inventory on 9 December 2026."
          ]
        },
        {
          "heading": "Need help with a product issue?",
          "paragraphs": [
            "Use the available troubleshooting and help topics."
          ],
          "links": [
            {
              "path": "/troubleshooting",
              "label": "Troubleshooting"
            },
            {
              "path": "/support",
              "label": "Support Center"
            }
          ]
        },
        {
          "heading": "More help",
          "paragraphs": [
            "The website does not collect support requests or health data."
          ],
          "links": [
            {
              "path": "/contact",
              "label": "Contact fitmacros"
            }
          ]
        }
      ]
    },
    {
      "path": "/delete-account",
      "phase": "P07",
      "template": "utility",
      "disposition": "P07 retain noindex",
      "status": "ready",
      "required": true,
      "indexable": false,
      "title": "Delete account",
      "heading": "Account deletion",
      "description": "Understand the existing account deletion process and where to go for assistance.",
      "eyebrow": "HELP · EXISTING WEB SERVICE",
      "sections": [
        {
          "heading": "Which service does this apply to?",
          "paragraphs": [
            "This informational page describes the existing account-based fitmacros web service. The Lab marketing website has no account or deletion capability. Native release account behavior is not yet verified."
          ]
        },
        {
          "heading": "Review the implications first",
          "paragraphs": [
            "Deleting an account can affect access to your saved history, meal templates, account-linked settings, and premium-related records. Before making the request, review whether you still need any of that information and whether there are open billing or support matters that should be resolved first."
          ]
        },
        {
          "heading": "Use the in-app Delete Account flow first",
          "paragraphs": [
            "If you can still sign in, use the Delete Account screen inside fitmacros instead of opening a manual support case. That flow lets you choose either immediate deletion or a 7-day grace period from the account owner session itself."
          ]
        },
        {
          "heading": "When Contact is still the right path",
          "paragraphs": [
            "Use Contact only if you cannot access the account that needs to be deleted, need help resolving billing before deletion, or need support to verify ownership because you have lost normal account access."
          ]
        },
        {
          "heading": "What to expect after the request",
          "paragraphs": [
            "Immediate deletion signs you out and starts permanent data removal right away. A 7-day grace-period request signs you out, pauses normal app access, and keeps a restore window available until the deadline passes."
          ]
        },
        {
          "heading": "Need assistance?",
          "paragraphs": [
            "If you cannot access the account, use the existing contact handoff."
          ],
          "links": [
            {
              "path": "/contact",
              "label": "Contact fitmacros"
            },
            {
              "path": "/privacy",
              "label": "Privacy Policy"
            }
          ]
        }
      ]
    },
    {
      "path": "/features/food-logging",
      "phase": "P03",
      "template": "feature",
      "disposition": "P03 new route",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "CAP-02",
        "CAP-03",
        "CAP-04"
      ],
      "title": "Food Logging",
      "heading": "Record a meal without losing the moment.",
      "description": "Find a food, review its portion and place the entry in the right meal. Explore an illustrated iOS source workflow.",
      "eyebrow": "01 / FOOD LOGGING",
      "heroAsset": "CAP-03",
      "tone": "logging",
      "claims": [
        "CL-01:ios",
        "CL-07:ios"
      ],
      "evidenceStates": {
        "CL-01:ios": "source-only",
        "CL-07:ios": "source-only"
      },
      "sections": [
        {
          "heading": "Search for the food you ate.",
          "paragraphs": [
            "Use Search or Ask. The current iOS source uses All, Recents and Favorites for active search; the counts depend on the query."
          ],
          "id": "search",
          "style": "split",
          "assets": [
            "CAP-02"
          ]
        },
        {
          "heading": "Review the amount.",
          "paragraphs": [
            "Confirm Food shows a total and individual entry information. The entry menu includes Edit Portion, allowing the weight or volume and serving count to be reviewed before saving. This sample uses 150 g of cooked rice, one serving, 195 kcal, 4 g protein, 42 g carbohydrates and 0.5 g fat."
          ],
          "style": "split",
          "assets": [
            "CAP-03"
          ]
        },
        {
          "heading": "Find the same food in Logs.",
          "paragraphs": [
            "After saving the illustrated entry to Lunch, the sample daily total rises from 760 to 955 kcal. Logs provides entry and meal actions; edit or remove only the intended record. Illustrations use synthetic data rather than a captured or measured native run."
          ],
          "style": "split",
          "assets": [
            "CAP-04"
          ]
        },
        {
          "heading": "Voice",
          "paragraphs": [
            "Voice transcription appears in the iOS source. It is an optional input method, and the editable transcript should be reviewed before using it. Shipping behavior is not verified."
          ],
          "id": "voice"
        },
        {
          "heading": "Barcode",
          "paragraphs": [
            "Barcode scanning is present in source; a match is not a guarantee of nutrition accuracy. Review the food and portion. Availability remains unverified."
          ],
          "id": "barcode"
        },
        {
          "heading": "Photo",
          "paragraphs": [
            "Photo input is present in source, but AI image nutrition analysis is not connected. The current source directs you to Search or Manual Entry after taking a photo. Shipping behavior is unverified. The website requests neither camera nor microphone permissions."
          ],
          "id": "photo"
        },
        {
          "heading": "Keep the numbers in context.",
          "paragraphs": [
            "Offline behavior, supported platforms and actual shipping flows require separate verification. No offline or availability promise is made here."
          ],
          "links": [
            {
              "path": "/features/auto-log",
              "label": "Auto-Log"
            },
            {
              "path": "/features/nutrition-insights",
              "label": "Nutrition & Insights"
            }
          ]
        },
        {
          "heading": "Practical help",
          "paragraphs": [
            "Explore these source-checked guides."
          ],
          "links": [
            {
              "path": "/support/getting-started",
              "label": "Log your first meal"
            },
            {
              "path": "/support/search-food",
              "label": "Find a food by name"
            },
            {
              "path": "/support/portions-and-serving",
              "label": "Review weight and servings"
            },
            {
              "path": "/support/favorites-and-recents",
              "label": "Find favorites and recently logged foods"
            }
          ]
        }
      ]
    },
    {
      "path": "/features/auto-log",
      "phase": "P03",
      "template": "feature",
      "disposition": "P03 new route",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Auto-Log",
      "heading": "Auto-Log",
      "description": "Auto-Log is planned for Release 1. Setup and availability details will be shared once verified.",
      "eyebrow": "PLANNED FOR RELEASE 1",
      "tone": "logging",
      "heroAsset": "ART-AUTO",
      "requiredAssets": [
        "ART-AUTO"
      ],
      "claims": [
        "CL-02:ios",
        "CL-02:android"
      ],
      "evidenceStates": {
        "CL-02:ios": "planned",
        "CL-02:android": "planned"
      },
      "sections": [
        {
          "heading": "For now, explore food logging.",
          "paragraphs": [
            "The planned scope is intentionally shown without simulated settings, schedules, results or setup instructions."
          ],
          "links": [
            {
              "path": "/features/food-logging",
              "label": "Food Logging"
            },
            {
              "path": "/features",
              "label": "Explore Features"
            }
          ]
        },
        {
          "heading": "General help",
          "paragraphs": [
            "Setup guides for Auto-Log are not yet available."
          ],
          "links": [
            {
              "path": "/support",
              "label": "Support Center"
            }
          ]
        }
      ]
    },
    {
      "path": "/features/nutrition-insights",
      "phase": "P03",
      "template": "feature",
      "disposition": "P03 new route",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "CAP-05",
        "CAP-06",
        "CAP-07"
      ],
      "title": "Nutrition & Insights",
      "heading": "See the numbers in context.",
      "description": "Explore the relationship between what you record, your daily goals and the nutrient values that are available.",
      "eyebrow": "03 / NUTRITION & INSIGHTS",
      "tone": "insights",
      "heroAsset": "CAP-05",
      "claims": [
        "CL-03:ios"
      ],
      "evidenceStates": {
        "CL-03:ios": "source-only"
      },
      "sections": [
        {
          "heading": "Goals are a reference point.",
          "paragraphs": [
            "The illustrated Logs view uses calorie, protein, carbohydrate and fat goal cards. Goals are individual context, not a clinical recommendation."
          ],
          "style": "split",
          "assets": [
            "CAP-04"
          ]
        },
        {
          "heading": "Look at a week, not a single moment.",
          "paragraphs": [
            "The current source shows weekly nutrient cards with averages over reported values. In the example, 1,840, 1,980 and 955 kcal give a reported average of approximately 1,591.7 kcal. Future or unreported days are not observed zeroes."
          ],
          "style": "split",
          "assets": [
            "CAP-06"
          ]
        },
        {
          "heading": "Unknown does not mean zero.",
          "paragraphs": [
            "A missing nutrient value must not be interpreted as a measured zero. Partial totals describe available observations. The illustrative average is not a clinical inference or a prediction."
          ],
          "style": "split",
          "assets": [
            "CAP-07"
          ]
        },
        {
          "heading": "Practical help",
          "paragraphs": [
            "Explore these source-checked guides."
          ],
          "links": [
            {
              "path": "/support/unknown-vs-zero",
              "label": "What is the difference between unknown and zero?"
            }
          ]
        },
        {
          "heading": "How to interpret the numbers",
          "paragraphs": [
            "Understand the boundaries of estimates and reported nutrient values."
          ],
          "links": [
            {
              "path": "/methodology",
              "label": "Methodology"
            }
          ]
        }
      ]
    },
    {
      "path": "/features/food-library",
      "phase": "P03",
      "template": "feature",
      "disposition": "P03 new route",
      "status": "ready",
      "required": true,
      "indexable": true,
      "requiredAssets": [
        "CAP-08",
        "CAP-09",
        "CAP-10"
      ],
      "title": "Food Library & Recipes",
      "heading": "Make familiar food easier to find.",
      "description": "Keep the Ingredients, Dishes and Meals you create in one personal library. Illustrations explain the current source taxonomy and sample portions.",
      "eyebrow": "04 / FOOD LIBRARY & RECIPES",
      "tone": "library",
      "heroAsset": "CAP-08",
      "claims": [
        "CL-04:ios"
      ],
      "evidenceStates": {
        "CL-04:ios": "source-only"
      },
      "sections": [
        {
          "heading": "Start with an ingredient.",
          "paragraphs": [
            "The personal Ingredients category uses Search Ingredients to find saved items. It is distinct from the curated catalog used in food logging."
          ],
          "style": "split",
          "assets": [
            "CAP-08"
          ]
        },
        {
          "heading": "Build a dish from measured components.",
          "paragraphs": [
            "The Edit Dish source supports Ingredients and Add Ingredient. This synthetic example combines 150 g of cooked rice and 100 g of chicken breast. The displayed ingredient amounts sum to 250 g."
          ],
          "style": "split",
          "assets": [
            "CAP-09"
          ]
        },
        {
          "heading": "Review derived nutrition.",
          "paragraphs": [
            "The example uses 360 kcal and 35 g protein for the 250 g dish. Ingredient values are entered for their serving weight and stored per 100 g; missing source nutrients remain unknown. These are illustrative values, not a published recipe or a guarantee of accuracy."
          ],
          "style": "split",
          "assets": [
            "CAP-10"
          ]
        },
        {
          "heading": "Practical help",
          "paragraphs": [
            "Explore these source-checked guides."
          ],
          "links": [
            {
              "path": "/support/recipes-and-ingredients",
              "label": "Create or edit a dish"
            },
            {
              "path": "/support/nutrition-estimates",
              "label": "Understand portions and nutrition estimates"
            }
          ]
        },
        {
          "heading": "How to interpret the numbers",
          "paragraphs": [
            "Understand the boundaries of estimates and reported nutrient values."
          ],
          "links": [
            {
              "path": "/methodology",
              "label": "Methodology"
            }
          ]
        }
      ]
    },
    {
      "path": "/integrations",
      "phase": "P04",
      "template": "hub",
      "disposition": "P04 new route",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Integrations",
      "heading": "Your nutrition, in context.",
      "description": "Explore the two platform-specific integrations planned for Release 1. Connection behavior and compatible versions remain unverified.",
      "eyebrow": "INTEGRATIONS",
      "claims": [
        "CL-05:ios",
        "CL-06:android"
      ],
      "evidenceStates": {
        "CL-05:ios": "planned",
        "CL-06:android": "planned"
      },
      "sections": [
        {
          "heading": "Apple Health",
          "paragraphs": [
            "iOS · Planned for Release 1. Connection, data directions, permissions and compatible versions will be documented after verification."
          ],
          "style": "feature-panel",
          "tone": "library",
          "assets": [
            "ART-APPLE"
          ],
          "links": [
            {
              "path": "/integrations/apple-health",
              "label": "Apple Health"
            }
          ]
        },
        {
          "heading": "Health Connect",
          "paragraphs": [
            "Android · Planned for Release 1. Connection, data directions, permissions and compatible versions will be documented after verification."
          ],
          "style": "feature-panel",
          "tone": "integration",
          "assets": [
            "ART-CONNECT"
          ],
          "links": [
            {
              "path": "/integrations/health-connect",
              "label": "Health Connect"
            }
          ]
        }
      ]
    },
    {
      "path": "/integrations/apple-health",
      "phase": "P04",
      "template": "integration",
      "disposition": "P04 new route",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Apple Health",
      "heading": "Apple Health",
      "description": "Apple Health is planned for Release 1 on iOS. Connection and availability details will be shared once verified.",
      "eyebrow": "IOS / PLANNED FOR RELEASE 1",
      "tone": "library",
      "heroAsset": "ART-APPLE",
      "requiredAssets": [
        "ART-APPLE"
      ],
      "claims": [
        "CL-05:ios"
      ],
      "evidenceStates": {
        "CL-05:ios": "planned"
      },
      "sections": [
        {
          "heading": "What is not yet confirmed.",
          "paragraphs": [
            "Compatible OS versions, connection steps, permissions, data directions, duplicate handling, disconnect and recovery are not verified. This page does not ask for health data or attempt a connection."
          ]
        },
        {
          "heading": "Explore the product while you wait.",
          "paragraphs": [
            "The website provides information only; it does not connect to a health service."
          ],
          "links": [
            {
              "path": "/integrations",
              "label": "All integrations"
            },
            {
              "path": "/features/food-logging",
              "label": "Food Logging"
            }
          ]
        },
        {
          "heading": "General help",
          "paragraphs": [
            "Platform-specific setup and troubleshooting guides are withheld until verified."
          ],
          "links": [
            {
              "path": "/support",
              "label": "Support Center"
            }
          ]
        }
      ]
    },
    {
      "path": "/integrations/health-connect",
      "phase": "P04",
      "template": "integration",
      "disposition": "P04 new route",
      "status": "ready",
      "required": true,
      "indexable": true,
      "title": "Health Connect",
      "heading": "Health Connect",
      "description": "Health Connect is planned for Release 1 on Android. Connection and availability details will be shared once verified.",
      "eyebrow": "ANDROID / PLANNED FOR RELEASE 1",
      "tone": "integration",
      "heroAsset": "ART-CONNECT",
      "requiredAssets": [
        "ART-CONNECT"
      ],
      "claims": [
        "CL-06:android"
      ],
      "evidenceStates": {
        "CL-06:android": "planned"
      },
      "sections": [
        {
          "heading": "What is not yet confirmed.",
          "paragraphs": [
            "Compatible OS versions, connection steps, permissions, data directions, duplicate handling, disconnect and recovery are not verified. This page does not ask for health data or attempt a connection."
          ]
        },
        {
          "heading": "Explore the product while you wait.",
          "paragraphs": [
            "The website provides information only; it does not connect to a health service."
          ],
          "links": [
            {
              "path": "/integrations",
              "label": "All integrations"
            },
            {
              "path": "/features/food-logging",
              "label": "Food Logging"
            }
          ]
        },
        {
          "heading": "General help",
          "paragraphs": [
            "Platform-specific setup and troubleshooting guides are withheld until verified."
          ],
          "links": [
            {
              "path": "/support",
              "label": "Support Center"
            }
          ]
        }
      ]
    },
    {
      "path": "/support/getting-started",
      "phase": "P06",
      "template": "guide",
      "category": "getting-started",
      "disposition": "Ready-only support guide",
      "status": "ready",
      "required": false,
      "indexable": true,
      "title": "Log your first meal",
      "heading": "Log your first meal",
      "description": "Follow the source-checked iOS path from Log Food to a saved entry.",
      "eyebrow": "HELP GUIDE · iOS SOURCE PREVIEW",
      "sections": [
        {
          "heading": "Follow these steps",
          "paragraphs": [],
          "steps": [
            "Open Logs and use the Plus action or the Add Food action for your meal.",
            "Enter a food name in Search or Ask, then select the entry you intend to record.",
            "In Confirm Food, check the amount, Date and Category. Use the confirmation action once.",
            "Return to Logs and find the entry under the selected date and meal."
          ],
          "assets": [
            "CAP-04"
          ]
        },
        {
          "heading": "What to expect",
          "paragraphs": [
            "The source saves the reviewed entry and displays a Food logged success message after the storage update. The actual installed behavior still needs verification."
          ]
        },
        {
          "heading": "If something goes wrong",
          "paragraphs": [
            "If saving fails, the source keeps the review available and asks you to try again. Check the amount and date before retrying."
          ],
          "links": [
            {
              "path": "/support/search-food",
              "label": "Search for food"
            },
            {
              "path": "/support/portions-and-serving",
              "label": "Review portions"
            }
          ]
        }
      ],
      "claims": [
        "CL-01:ios"
      ],
      "evidenceStates": {
        "CL-01:ios": "source-only"
      },
      "sourceRefs": [
        {
          "path": "src/ui/LoggingModal.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "app/(main)/today.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "guideMeta": {
        "platform": "iOS",
        "version": "Lab 0.1.0 · source revision 350765179cdf",
        "proofOwner": "Native app verification pending"
      }
    },
    {
      "path": "/support/search-food",
      "phase": "P06",
      "template": "guide",
      "category": "logging",
      "disposition": "Ready-only support guide",
      "status": "ready",
      "required": false,
      "indexable": true,
      "title": "Find a food by name",
      "heading": "Find a food by name",
      "description": "Use the current iOS search tabs to narrow down your food results.",
      "eyebrow": "HELP GUIDE · iOS SOURCE PREVIEW",
      "sections": [
        {
          "heading": "Follow these steps",
          "paragraphs": [],
          "steps": [
            "Open Log Food and type a food name into Search or Ask.",
            "Use All to view matching records or Recents and Favorites to narrow the same query.",
            "Choose the appropriate record and review its amount and source in Confirm Food."
          ],
          "assets": [
            "CAP-02"
          ]
        },
        {
          "heading": "What to expect",
          "paragraphs": [
            "The active source uses distinct query-dependent counts for All, Recents and Favorites. Selecting a result opens review; it does not save the food immediately."
          ]
        },
        {
          "heading": "If something goes wrong",
          "paragraphs": [
            "If you find no matching records, try a shorter name or return to All. Manual Entry is also present in the initial Log Food screen. No catalog match or availability is guaranteed."
          ],
          "links": [
            {
              "path": "/support/favorites-and-recents",
              "label": "Favorites and Recents"
            },
            {
              "path": "/support/portions-and-serving",
              "label": "Portions and serving"
            }
          ]
        }
      ],
      "claims": [
        "CL-01:ios"
      ],
      "evidenceStates": {
        "CL-01:ios": "source-only"
      },
      "sourceRefs": [
        {
          "path": "src/ui/LoggingModal.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/QuickSearch.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/domain/searchResults.mjs",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "guideMeta": {
        "platform": "iOS",
        "version": "Lab 0.1.0 · source revision 350765179cdf",
        "proofOwner": "Native app verification pending"
      }
    },
    {
      "path": "/support/favorites-and-recents",
      "phase": "P06",
      "template": "guide",
      "category": "logging",
      "disposition": "Ready-only support guide",
      "status": "ready",
      "required": false,
      "indexable": true,
      "title": "Find favorites and recently logged foods",
      "heading": "Find favorites and recently logged foods",
      "description": "Revisit a familiar food using the source-defined Favorites and Recents lists.",
      "eyebrow": "HELP GUIDE · iOS SOURCE PREVIEW",
      "sections": [
        {
          "heading": "Follow these steps",
          "paragraphs": [],
          "steps": [
            "Open Log Food. The initial screen includes Favorites and Recents.",
            "To find a specific item, type a query and choose Favorites or Recents in the active search tabs.",
            "Select a record and review the amount and meal before confirming.",
            "To favorite a food, open the entry’s More menu in Confirm Food and choose Favorite where available."
          ],
          "assets": [
            "CAP-02"
          ]
        },
        {
          "heading": "What to expect",
          "paragraphs": [
            "Favorites and recent records are distinct saved identities in the current source. The amount is reviewed again before any new log is saved."
          ]
        },
        {
          "heading": "If something goes wrong",
          "paragraphs": [
            "If the list is empty, begin with a food search. If a favorite change cannot be saved, the source provides a retry action."
          ],
          "links": [
            {
              "path": "/support/getting-started",
              "label": "Log your first meal"
            },
            {
              "path": "/support/search-food",
              "label": "Find a food"
            }
          ]
        }
      ],
      "claims": [
        "CL-01:ios"
      ],
      "evidenceStates": {
        "CL-01:ios": "source-only"
      },
      "sourceRefs": [
        {
          "path": "src/ui/LoggingModal.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/FoodDetailsContent.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "guideMeta": {
        "platform": "iOS",
        "version": "Lab 0.1.0 · source revision 350765179cdf",
        "proofOwner": "Native app verification pending"
      }
    },
    {
      "path": "/support/portions-and-serving",
      "phase": "P06",
      "template": "guide",
      "category": "logging",
      "disposition": "Ready-only support guide",
      "status": "ready",
      "required": false,
      "indexable": true,
      "title": "Review weight and servings",
      "heading": "Review weight and servings",
      "description": "Understand the individual portion editor in Confirm Food.",
      "eyebrow": "HELP GUIDE · iOS SOURCE PREVIEW",
      "sections": [
        {
          "heading": "Follow these steps",
          "paragraphs": [],
          "steps": [
            "Open a food in Confirm Food and locate its individual entry.",
            "Open More, then Edit Portion.",
            "Set the weight or volume per serving, as supported by the selected food, and the number of servings.",
            "Choose Apply to update the review, or Cancel to discard the draft. Check the total before confirming the log."
          ],
          "assets": [
            "CAP-03"
          ]
        },
        {
          "heading": "What to expect",
          "paragraphs": [
            "The current source updates the individual review only on Apply. Cancel does not mutate the selected entry."
          ]
        },
        {
          "heading": "If something goes wrong",
          "paragraphs": [
            "If a portion is invalid, correct the amount and units. The source limits a valid entry to 5,000 g equivalent and requires verified density for volume conversion."
          ],
          "links": [
            {
              "path": "/support/getting-started",
              "label": "Log your first meal"
            },
            {
              "path": "/support/nutrition-estimates",
              "label": "Understand nutrition estimates"
            }
          ]
        }
      ],
      "claims": [
        "CL-01:ios"
      ],
      "evidenceStates": {
        "CL-01:ios": "source-only"
      },
      "sourceRefs": [
        {
          "path": "src/ui/FoodDetailsContent.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/LoggingModal.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "guideMeta": {
        "platform": "iOS",
        "version": "Lab 0.1.0 · source revision 350765179cdf",
        "proofOwner": "Native app verification pending"
      }
    },
    {
      "path": "/support/edit-or-remove-food",
      "phase": "P06",
      "template": "guide",
      "category": "logging",
      "disposition": "Ready-only support guide",
      "status": "ready",
      "required": false,
      "indexable": true,
      "title": "Edit or remove a logged food",
      "heading": "Edit or remove a logged food",
      "description": "Correct an existing diary entry or remove it from the selected day.",
      "eyebrow": "HELP GUIDE · SOURCE PREVIEW",
      "sections": [
        {
          "heading": "Follow these steps",
          "paragraphs": [],
          "steps": [
            "Open Logs and choose the day and meal that contains the entry.",
            "Tap the entry to open its details and review or correct its portion.",
            "For removal, use the entry’s actions menu and choose Delete. Review the confirmation before continuing."
          ],
          "assets": []
        },
        {
          "heading": "What to expect",
          "paragraphs": [
            "The app updates the selected entry or removes it from the selected day after confirmation and a successful save."
          ]
        },
        {
          "heading": "If something goes wrong",
          "paragraphs": [
            "If a save fails, keep the entry available and retry when storage is ready. Check the day before submitting another change."
          ],
          "links": [
            {
              "path": "/support/portions-and-serving",
              "label": "Review portions"
            },
            {
              "path": "/troubleshooting",
              "label": "Troubleshooting"
            }
          ]
        }
      ],
      "claims": [
        "CL-01:ios"
      ],
      "evidenceStates": {
        "CL-01:ios": "source-only"
      },
      "sourceRefs": [
        {
          "path": "src/ui/MealSection.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "app/(main)/today.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/FoodDetailsContent.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "guideMeta": {
        "platform": "iOS / existing service as indicated",
        "version": "Lab 0.1.0 · source review",
        "proofOwner": "Native QA"
      }
    },
    {
      "path": "/support/offline-and-recovery",
      "phase": "P06",
      "template": "guide",
      "category": "logging",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    },
    {
      "path": "/support/recipes-and-ingredients",
      "phase": "P06",
      "template": "guide",
      "category": "library",
      "disposition": "Ready-only support guide",
      "status": "ready",
      "required": false,
      "indexable": true,
      "title": "Create or edit a dish",
      "heading": "Create or edit a dish",
      "description": "Use personal Ingredients and Dishes, with quantities and derived nutrition.",
      "eyebrow": "HELP GUIDE · iOS SOURCE PREVIEW",
      "sections": [
        {
          "heading": "Follow these steps",
          "paragraphs": [],
          "steps": [
            "Open Library and choose Dishes. Use the Create action or open an existing dish.",
            "Enter the dish name and use Add Ingredient to search for a component.",
            "Set each ingredient’s weight in grams. Review the derived nutrition and total ingredient weight.",
            "Confirm the editor only after reviewing the ingredients and amounts."
          ],
          "assets": [
            "CAP-09"
          ]
        },
        {
          "heading": "What to expect",
          "paragraphs": [
            "The source recalculates derived nutrition from selected ingredient weights and keeps missing source nutrients unknown."
          ]
        },
        {
          "heading": "If something goes wrong",
          "paragraphs": [
            "If an ingredient is missing, search for another verified source item or create a personal Ingredient with the information you know. Do not replace unknown values with guessed zeros."
          ],
          "links": [
            {
              "path": "/support/nutrition-estimates",
              "label": "Understand nutrition estimates"
            },
            {
              "path": "/support/unknown-vs-zero",
              "label": "Unknown versus zero"
            }
          ]
        }
      ],
      "claims": [
        "CL-04:ios"
      ],
      "evidenceStates": {
        "CL-04:ios": "source-only"
      },
      "sourceRefs": [
        {
          "path": "app/(main)/library.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "app/library/[category].tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/PersonalLibraryEditor.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "guideMeta": {
        "platform": "iOS",
        "version": "Lab 0.1.0 · source revision 350765179cdf",
        "proofOwner": "Native app verification pending"
      }
    },
    {
      "path": "/support/nutrition-estimates",
      "phase": "P06",
      "template": "guide",
      "category": "library",
      "disposition": "Ready-only support guide",
      "status": "ready",
      "required": false,
      "indexable": true,
      "title": "Understand portions and nutrition estimates",
      "heading": "Understand portions and nutrition estimates",
      "description": "Understand the serving weight and per-100-gram basis in the personal library.",
      "eyebrow": "HELP GUIDE · iOS SOURCE PREVIEW",
      "sections": [
        {
          "heading": "Follow these steps",
          "paragraphs": [],
          "steps": [
            "Open Library, then Ingredients, and create or review a personal ingredient.",
            "Enter values for the stated serving weight. Leave nutrients blank when they are unknown.",
            "When using the ingredient in a dish, review its gram amount and derived nutrition."
          ],
          "assets": [
            "CAP-10"
          ]
        },
        {
          "heading": "What to expect",
          "paragraphs": [
            "The personal ingredient editor stores its nutrient values per 100 g and the dish editor derives totals from the ingredient amounts. This is a model, not a laboratory measurement."
          ]
        },
        {
          "heading": "If something goes wrong",
          "paragraphs": [
            "Check whether source values describe the same food and preparation. For uncertain nutrition information, use the most appropriate source and retain missing fields as unknown."
          ],
          "links": [
            {
              "path": "/support/recipes-and-ingredients",
              "label": "Create or edit a dish"
            },
            {
              "path": "/support/unknown-vs-zero",
              "label": "Unknown versus zero"
            }
          ]
        }
      ],
      "claims": [
        "CL-04:ios"
      ],
      "evidenceStates": {
        "CL-04:ios": "source-only"
      },
      "sourceRefs": [
        {
          "path": "src/ui/PersonalLibraryEditor.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/FoodDetailsContent.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "guideMeta": {
        "platform": "iOS",
        "version": "Lab 0.1.0 · source revision 350765179cdf",
        "proofOwner": "Native app verification pending"
      }
    },
    {
      "path": "/support/unknown-vs-zero",
      "phase": "P06",
      "template": "guide",
      "category": "nutrition",
      "disposition": "Ready-only support guide",
      "status": "ready",
      "required": false,
      "indexable": true,
      "title": "What is the difference between unknown and zero?",
      "heading": "What is the difference between unknown and zero?",
      "description": "Interpret missing nutrient values and partial totals without treating absence as zero.",
      "eyebrow": "HELP GUIDE · iOS SOURCE PREVIEW",
      "sections": [
        {
          "heading": "Follow these steps",
          "paragraphs": [],
          "steps": [
            "Review the recorded values and units in Logs or Insights.",
            "If a value is not reported, keep it distinct from an explicit measured zero.",
            "Consider the coverage of your entries when interpreting a partial total or weekly average."
          ],
          "assets": [
            "CAP-07"
          ]
        },
        {
          "heading": "What to expect",
          "paragraphs": [
            "The source distinguishes null nutrient values, known observations and partial data. A partial total is not proof of complete intake."
          ]
        },
        {
          "heading": "If something goes wrong",
          "paragraphs": [
            "Review source information for the food or recipe. If a value is unavailable, do not invent one."
          ],
          "links": [
            {
              "path": "/support/nutrition-estimates",
              "label": "Understand nutrition estimates"
            },
            {
              "path": "/features/nutrition-insights",
              "label": "Nutrition & Insights"
            }
          ]
        }
      ],
      "claims": [
        "CL-03:ios"
      ],
      "evidenceStates": {
        "CL-03:ios": "source-only"
      },
      "sourceRefs": [
        {
          "path": "app/(main)/today.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "app/(main)/insights.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/MetricTile.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/FoodDetailsContent.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "guideMeta": {
        "platform": "iOS",
        "version": "Lab 0.1.0 · source revision 350765179cdf",
        "proofOwner": "Native app verification pending"
      }
    },
    {
      "path": "/support/auto-log-setup",
      "phase": "P06",
      "template": "guide",
      "category": "auto-log",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    },
    {
      "path": "/support/auto-log-pause-stop",
      "phase": "P06",
      "template": "guide",
      "category": "auto-log",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    },
    {
      "path": "/support/apple-health-setup",
      "phase": "P06",
      "template": "guide",
      "category": "integrations",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    },
    {
      "path": "/support/apple-health-troubleshooting",
      "phase": "P06",
      "template": "guide",
      "category": "integrations",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    },
    {
      "path": "/support/health-connect-setup",
      "phase": "P06",
      "template": "guide",
      "category": "integrations",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    },
    {
      "path": "/support/health-connect-troubleshooting",
      "phase": "P06",
      "template": "guide",
      "category": "integrations",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    },
    {
      "path": "/support/privacy-and-data",
      "phase": "P06",
      "template": "guide",
      "category": "account-privacy",
      "disposition": "Ready-only support guide",
      "status": "ready",
      "required": false,
      "indexable": true,
      "title": "Privacy and your data",
      "heading": "Privacy and your data",
      "description": "Find the current privacy policy, existing account-deletion information and support contact.",
      "eyebrow": "HELP GUIDE · SOURCE PREVIEW",
      "sections": [
        {
          "heading": "Follow these steps",
          "paragraphs": [],
          "steps": [
            "Read the Privacy Policy for the existing account-based service.",
            "If you need to delete an existing account, follow the Account Deletion information for that service.",
            "If you cannot access the account or have a privacy question, use Contact."
          ],
          "assets": []
        },
        {
          "heading": "What to expect",
          "paragraphs": [
            "You reach the existing service information without entering personal or health data on the Lab website."
          ]
        },
        {
          "heading": "If something goes wrong",
          "paragraphs": [
            "This website has no sign-in, data export or deletion action. Do not provide sensitive data here; use the existing contact destination when appropriate."
          ],
          "links": [
            {
              "path": "/privacy",
              "label": "Privacy Policy"
            },
            {
              "path": "/delete-account",
              "label": "Account deletion"
            },
            {
              "path": "/contact",
              "label": "Contact"
            }
          ]
        }
      ],
      "claims": [],
      "evidenceStates": {},
      "sourceRefs": [
        {
          "path": "src/features/public/modern/privacy.json",
          "revision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd"
        },
        {
          "path": "src/features/public/infoPages.js",
          "revision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd"
        }
      ],
      "guideMeta": {
        "platform": "iOS / existing service as indicated",
        "version": "Lab 0.1.0 · source review",
        "proofOwner": "Native QA"
      }
    },
    {
      "path": "/support/billing",
      "phase": "P06",
      "template": "guide",
      "category": "account-privacy",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    },
    {
      "path": "/support/voice-logging",
      "phase": "P06",
      "template": "guide",
      "category": "logging",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    },
    {
      "path": "/support/barcode-logging",
      "phase": "P06",
      "template": "guide",
      "category": "logging",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    },
    {
      "path": "/support/photo-logging",
      "phase": "P06",
      "template": "guide",
      "category": "logging",
      "disposition": "Ready-only support guide",
      "status": "planned",
      "required": false,
      "indexable": true
    }
  ],
  "claims": [
    {
      "id": "CL-01",
      "platform": "ios",
      "name": "Food logging",
      "status": "source-only",
      "required": true,
      "allowedCopy": "",
      "revision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "evidence": []
    },
    {
      "id": "CL-01",
      "platform": "android",
      "name": "Food logging",
      "status": "planned",
      "required": true,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-02",
      "platform": "ios",
      "name": "Auto-Log",
      "status": "planned",
      "required": true,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-02",
      "platform": "android",
      "name": "Auto-Log",
      "status": "planned",
      "required": true,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-03",
      "platform": "ios",
      "name": "Nutrition & Insights",
      "status": "source-only",
      "required": true,
      "allowedCopy": "",
      "revision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "evidence": []
    },
    {
      "id": "CL-03",
      "platform": "android",
      "name": "Nutrition & Insights",
      "status": "planned",
      "required": true,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-04",
      "platform": "ios",
      "name": "Library & Recipes",
      "status": "source-only",
      "required": true,
      "allowedCopy": "",
      "revision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "evidence": []
    },
    {
      "id": "CL-04",
      "platform": "android",
      "name": "Library & Recipes",
      "status": "planned",
      "required": true,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-05",
      "platform": "ios",
      "name": "Apple Health",
      "status": "planned",
      "required": true,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-06",
      "platform": "android",
      "name": "Health Connect",
      "status": "planned",
      "required": true,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-07",
      "platform": "ios",
      "name": "Voice / barcode / photo",
      "status": "source-only",
      "required": false,
      "allowedCopy": "",
      "revision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "evidence": []
    },
    {
      "id": "CL-07",
      "platform": "android",
      "name": "Voice / barcode / photo",
      "status": "planned",
      "required": false,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-08",
      "platform": "ios",
      "name": "Offline",
      "status": "planned",
      "required": false,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-08",
      "platform": "android",
      "name": "Offline",
      "status": "planned",
      "required": false,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-09",
      "platform": "ios",
      "name": "Tiers / availability",
      "status": "planned",
      "required": true,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    },
    {
      "id": "CL-09",
      "platform": "android",
      "name": "Tiers / availability",
      "status": "planned",
      "required": true,
      "allowedCopy": "",
      "revision": null,
      "evidence": []
    }
  ],
  "assetSlots": [
    {
      "id": "CAP-01",
      "kind": "mockup",
      "status": "ready",
      "phase": "P02",
      "section": "Hero Logs",
      "required": true
    },
    {
      "id": "CAP-02",
      "kind": "mockup",
      "status": "ready",
      "phase": "P03",
      "section": "Manual Search",
      "required": true
    },
    {
      "id": "CAP-03",
      "kind": "mockup",
      "status": "ready",
      "phase": "P03",
      "section": "Confirm Food",
      "required": true
    },
    {
      "id": "CAP-04",
      "kind": "mockup",
      "status": "ready",
      "phase": "P03",
      "section": "Saved Logs",
      "required": true
    },
    {
      "id": "CAP-05",
      "kind": "mockup",
      "status": "ready",
      "phase": "P03",
      "section": "Insights summary",
      "required": true
    },
    {
      "id": "CAP-06",
      "kind": "mockup",
      "status": "ready",
      "phase": "P03",
      "section": "Targets and trend",
      "required": true
    },
    {
      "id": "CAP-07",
      "kind": "mockup",
      "status": "ready",
      "phase": "P03",
      "section": "Unknown data",
      "required": true
    },
    {
      "id": "CAP-08",
      "kind": "mockup",
      "status": "ready",
      "phase": "P03",
      "section": "Library search",
      "required": true
    },
    {
      "id": "CAP-09",
      "kind": "mockup",
      "status": "ready",
      "phase": "P03",
      "section": "Dish ingredients",
      "required": true
    },
    {
      "id": "CAP-10",
      "kind": "mockup",
      "status": "ready",
      "phase": "P03",
      "section": "Recipe",
      "required": true
    },
    {
      "id": "CAP-A1",
      "kind": "mockup",
      "status": "planned",
      "phase": "P03",
      "section": "Setup",
      "required": false
    },
    {
      "id": "CAP-A2",
      "kind": "mockup",
      "status": "planned",
      "phase": "P03",
      "section": "Trigger",
      "required": false
    },
    {
      "id": "CAP-A3",
      "kind": "mockup",
      "status": "planned",
      "phase": "P03",
      "section": "Entry",
      "required": false
    },
    {
      "id": "CAP-A4",
      "kind": "mockup",
      "status": "planned",
      "phase": "P03",
      "section": "Stop",
      "required": false
    },
    {
      "id": "CAP-I1",
      "kind": "mockup",
      "status": "planned",
      "phase": "P04",
      "section": "Apple Health source-backed UI",
      "required": false
    },
    {
      "id": "CAP-H1",
      "kind": "mockup",
      "status": "planned",
      "phase": "P04",
      "section": "Health Connect source-backed UI",
      "required": false
    },
    {
      "id": "CAP-V1",
      "kind": "mockup",
      "status": "planned",
      "phase": "P03",
      "section": "Voice",
      "required": false
    },
    {
      "id": "CAP-B1",
      "kind": "mockup",
      "status": "planned",
      "phase": "P03",
      "section": "Barcode",
      "required": false
    },
    {
      "id": "CAP-P1",
      "kind": "mockup",
      "status": "planned",
      "phase": "P03",
      "section": "Photo",
      "required": false
    },
    {
      "id": "ART-01",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
      "required": true
    },
    {
      "id": "ART-02",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/how-much-protein-do-you-actually-need-per-day",
      "required": true
    },
    {
      "id": "ART-03",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/cutting-vs-bulking-vs-maintenance-how-to-choose-and-how-long-to-stay",
      "required": true
    },
    {
      "id": "ART-04",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/why-most-macro-trackers-quit-in-week-three-and-how-to-not-be-one-of-them",
      "required": true
    },
    {
      "id": "ART-05",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
      "required": true
    },
    {
      "id": "ART-06",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/when-to-adjust-your-targets-and-when-to-stay-the-course",
      "required": true
    },
    {
      "id": "ART-07",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
      "required": true
    },
    {
      "id": "ART-08",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
      "required": true
    },
    {
      "id": "ART-09",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/how-to-read-a-weight-trend-without-overreacting-to-daily-scale-changes",
      "required": true
    },
    {
      "id": "ART-10",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense",
      "required": true
    },
    {
      "id": "ART-11",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/what-observed-tdee-means-and-when-you-should-not-trust-it-yet",
      "required": true
    },
    {
      "id": "ART-12",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/why-historical-targets-matter-when-reviewing-old-food-logs",
      "required": true
    },
    {
      "id": "ART-13",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/plateau-water-weight-or-logging-noise-what-to-check-before-changing-calories",
      "required": true
    },
    {
      "id": "ART-14",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/protein-is-on-target-but-calories-are-not-how-macro-crowding-happens",
      "required": true
    },
    {
      "id": "ART-15",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/how-to-build-repeat-meals-without-eating-the-exact-same-thing-every-day",
      "required": true
    },
    {
      "id": "ART-16",
      "kind": "editorial",
      "status": "ready",
      "phase": "P05",
      "section": "/articles/a-30-day-macro-review-what-to-look-at-before-changing-your-plan",
      "required": true
    }
  ],
  "assets": [
    {
      "id": "CAP-01",
      "kind": "mockup",
      "section": "Home hero",
      "rights": "Original static website illustration; synthetic data, no native capture or external catalog export",
      "alt": "Illustrated Logs screen with daily goal rings and an empty Lunch section.",
      "file": "assets/product/cap-01.webp",
      "width": 780,
      "height": 1520,
      "decodeEvidence": {
        "sha256": "ed9c7802526b98e4d9e792ba67deee5aa5e32b130220b2b5bf73bede74db6144",
        "width": 780,
        "height": 1520,
        "decoder": "Pillow actual WebP decode"
      },
      "platform": "ios",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceState": "Source-informed illustrative draft, not native runtime evidence",
      "variants": [
        {
          "file": "assets/product/cap-01-390.webp",
          "width": 390,
          "height": 760,
          "decodeEvidence": {
            "sha256": "91231cbe7b6358a99309f55a6283cd7a01cc9177af47ad4a4e484d5859cc08a4",
            "width": 390,
            "height": 760,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "CAP-02",
      "kind": "mockup",
      "section": "Food logging search",
      "rights": "Original static website illustration; synthetic data, no native capture or external catalog export",
      "alt": "Illustrated Log Food search with All, Recents and Favorites and synthetic rice results.",
      "file": "assets/product/cap-02.webp",
      "width": 780,
      "height": 1520,
      "decodeEvidence": {
        "sha256": "6ecf26b7df25e7bb6de645a2e91bc893d9d760366aae9da77e2c999c6838c689",
        "width": 780,
        "height": 1520,
        "decoder": "Pillow actual WebP decode"
      },
      "platform": "ios",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceState": "Source-informed illustrative draft, not native runtime evidence",
      "variants": [
        {
          "file": "assets/product/cap-02-390.webp",
          "width": 390,
          "height": 760,
          "decodeEvidence": {
            "sha256": "7f9a429772691fc46daa2829d2a4424ec26d45cedc570f0e2dd726c56788dc06",
            "width": 390,
            "height": 760,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "CAP-03",
      "kind": "mockup",
      "section": "Food logging confirmation",
      "rights": "Original static website illustration; synthetic data, no native capture or external catalog export",
      "alt": "Illustrated Confirm Food with 150 grams of cooked rice, totals, date and Lunch category.",
      "file": "assets/product/cap-03.webp",
      "width": 780,
      "height": 1520,
      "decodeEvidence": {
        "sha256": "bb1b6ebd10ad211085884961fd9659d9b3189b569a98c434ec2b28e3f097afe1",
        "width": 780,
        "height": 1520,
        "decoder": "Pillow actual WebP decode"
      },
      "platform": "ios",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceState": "Source-informed illustrative draft, not native runtime evidence",
      "variants": [
        {
          "file": "assets/product/cap-03-390.webp",
          "width": 390,
          "height": 760,
          "decodeEvidence": {
            "sha256": "daef5ee1a08b517ffddf1ebe3c7600014ea27dab3f7ac67c807f4c091835316e",
            "width": 390,
            "height": 760,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "CAP-04",
      "kind": "mockup",
      "section": "Food logging result",
      "rights": "Original static website illustration; synthetic data, no native capture or external catalog export",
      "alt": "Illustrated Logs showing the same cooked rice saved to Lunch.",
      "file": "assets/product/cap-04.webp",
      "width": 780,
      "height": 1520,
      "decodeEvidence": {
        "sha256": "390ebb78ac5f481e832bb8fb07cbac8b33d3e91c4d863a399d12c517f73f50a5",
        "width": 780,
        "height": 1520,
        "decoder": "Pillow actual WebP decode"
      },
      "platform": "ios",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceState": "Source-informed illustrative draft, not native runtime evidence",
      "variants": [
        {
          "file": "assets/product/cap-04-390.webp",
          "width": 390,
          "height": 760,
          "decodeEvidence": {
            "sha256": "8be5e76cdab455c55daa4a6e04dbde9e8cc6504e5ebadd1994958b4b58f4ff33",
            "width": 390,
            "height": 760,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "CAP-05",
      "kind": "mockup",
      "section": "Nutrition & Insights",
      "rights": "Original static website illustration; synthetic data, no native capture or external catalog export",
      "alt": "Illustrated Insights weekly nutrient cards with synthetic averages.",
      "file": "assets/product/cap-05.webp",
      "width": 780,
      "height": 1520,
      "decodeEvidence": {
        "sha256": "0f519ceba648c4be2eba55ad1dc86599c99a9768ce83c22fc15d6618d7fdbefa",
        "width": 780,
        "height": 1520,
        "decoder": "Pillow actual WebP decode"
      },
      "platform": "ios",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceState": "Source-informed illustrative draft, not native runtime evidence",
      "variants": [
        {
          "file": "assets/product/cap-05-390.webp",
          "width": 390,
          "height": 760,
          "decodeEvidence": {
            "sha256": "da81290f79c0b58957837e216b9930176295892f17c416a44b40a5eff7effc91",
            "width": 390,
            "height": 760,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "CAP-06",
      "kind": "mockup",
      "section": "Nutrition weekly trend",
      "rights": "Original static website illustration; synthetic data, no native capture or external catalog export",
      "alt": "Illustrated Insights weekly bars and calorie average.",
      "file": "assets/product/cap-06.webp",
      "width": 780,
      "height": 1520,
      "decodeEvidence": {
        "sha256": "9bbe951601fefe4f7a689f4b1a442d2924cba4b577b6b813c172ae8527419035",
        "width": 780,
        "height": 1520,
        "decoder": "Pillow actual WebP decode"
      },
      "platform": "ios",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceState": "Source-informed illustrative draft, not native runtime evidence",
      "variants": [
        {
          "file": "assets/product/cap-06-390.webp",
          "width": 390,
          "height": 760,
          "decodeEvidence": {
            "sha256": "17e67faf5a0aea2e5512bb7c99860b9010be072392b03a1c2efc65d30520764f",
            "width": 390,
            "height": 760,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "CAP-07",
      "kind": "mockup",
      "section": "Unknown nutrient data",
      "rights": "Original static website illustration; synthetic data, no native capture or external catalog export",
      "alt": "Illustrated Insights with not-reported values and neutral unknown-day markers.",
      "file": "assets/product/cap-07.webp",
      "width": 780,
      "height": 1520,
      "decodeEvidence": {
        "sha256": "d8b7c57cb07226a36a16b51434e94168a1b68de56d1876ba666f0780e5e80ce4",
        "width": 780,
        "height": 1520,
        "decoder": "Pillow actual WebP decode"
      },
      "platform": "ios",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceState": "Source-informed illustrative draft, not native runtime evidence",
      "variants": [
        {
          "file": "assets/product/cap-07-390.webp",
          "width": 390,
          "height": 760,
          "decodeEvidence": {
            "sha256": "3a0e3dfaddd77dbde8acd9a31f9227b1c18874603e235ef4e46faf1de5273099",
            "width": 390,
            "height": 760,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "CAP-08",
      "kind": "mockup",
      "section": "Food library search",
      "rights": "Original static website illustration; synthetic data, no native capture or external catalog export",
      "alt": "Illustrated personal Ingredients category search showing synthetic rice records.",
      "file": "assets/product/cap-08.webp",
      "width": 780,
      "height": 1520,
      "decodeEvidence": {
        "sha256": "d2497ba7fc455a0bb76454d1bdd7d4dd88c1b726ca80714feb4746f6f5d89bc8",
        "width": 780,
        "height": 1520,
        "decoder": "Pillow actual WebP decode"
      },
      "platform": "ios",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceState": "Source-informed illustrative draft, not native runtime evidence",
      "variants": [
        {
          "file": "assets/product/cap-08-390.webp",
          "width": 390,
          "height": 760,
          "decodeEvidence": {
            "sha256": "2e5d1fc94d87cb0baec83f926fee71f5734857dad08d7e78b190bf2edea08bc5",
            "width": 390,
            "height": 760,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "CAP-09",
      "kind": "mockup",
      "section": "Dish ingredients",
      "rights": "Original static website illustration; synthetic data, no native capture or external catalog export",
      "alt": "Illustrated Edit Dish showing chicken and rice ingredient weights.",
      "file": "assets/product/cap-09.webp",
      "width": 780,
      "height": 1520,
      "decodeEvidence": {
        "sha256": "99d67f9d4d660353e600706356a9ed7b63ed30a6fb3b890f9514a7a5841c2bd6",
        "width": 780,
        "height": 1520,
        "decoder": "Pillow actual WebP decode"
      },
      "platform": "ios",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceState": "Source-informed illustrative draft, not native runtime evidence",
      "variants": [
        {
          "file": "assets/product/cap-09-390.webp",
          "width": 390,
          "height": 760,
          "decodeEvidence": {
            "sha256": "ea2fd5b00336890857b2dadd217bf576e3022991dd3d09bda6e9040633c668e5",
            "width": 390,
            "height": 760,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "CAP-10",
      "kind": "mockup",
      "section": "Dish nutrition",
      "rights": "Original static website illustration; synthetic data, no native capture or external catalog export",
      "alt": "Illustrated Edit Dish showing derived nutrition for the 250 gram synthetic dish.",
      "file": "assets/product/cap-10.webp",
      "width": 780,
      "height": 1520,
      "decodeEvidence": {
        "sha256": "0f585d2d1506266dc70b57685c016e90a646f2401bc1b02fccd3b06af7c3f5f1",
        "width": 780,
        "height": 1520,
        "decoder": "Pillow actual WebP decode"
      },
      "platform": "ios",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceState": "Source-informed illustrative draft, not native runtime evidence",
      "variants": [
        {
          "file": "assets/product/cap-10-390.webp",
          "width": 390,
          "height": 760,
          "decodeEvidence": {
            "sha256": "d8298986e848dc2c3723b1d550bb07275f94ba1cab5503261189dee469929f51",
            "width": 390,
            "height": 760,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-AUTO",
      "kind": "decorative",
      "section": "Auto-Log planned scope",
      "rights": "Original website-only abstract illustration; no platform mark or app screen",
      "alt": "Abstract cycle illustration for a planned feature; not an app screen.",
      "file": "assets/product/art-auto.webp",
      "width": 1200,
      "height": 800,
      "decodeEvidence": {
        "sha256": "033bf01074806429c2a38602271dd7e790d2a3fdd02bc19fce9838a9cd45fb52",
        "width": 1200,
        "height": 800,
        "decoder": "Pillow actual WebP decode"
      }
    },
    {
      "id": "ART-APPLE",
      "kind": "decorative",
      "section": "Apple Health planned scope",
      "rights": "Original website-only abstract illustration; no platform mark or app screen",
      "alt": "Abstract orbit illustration for a planned feature; not an app screen.",
      "file": "assets/product/art-apple.webp",
      "width": 1200,
      "height": 800,
      "decodeEvidence": {
        "sha256": "60f5fbb02c3a1184e0654c18f2fe864a975187022dc15c78673f808c2c5be3df",
        "width": 1200,
        "height": 800,
        "decoder": "Pillow actual WebP decode"
      }
    },
    {
      "id": "ART-CONNECT",
      "kind": "decorative",
      "section": "Health Connect planned scope",
      "rights": "Original website-only abstract illustration; no platform mark or app screen",
      "alt": "Abstract overlap illustration for a planned feature; not an app screen.",
      "file": "assets/product/art-connect.webp",
      "width": 1200,
      "height": 800,
      "decodeEvidence": {
        "sha256": "08c37092d0924fa9eb7bbf6c397c51a89d24ff3d1da77027c33addcd2fb97668",
        "width": 1200,
        "height": 800,
        "decoder": "Pillow actual WebP decode"
      }
    },
    {
      "id": "ART-01",
      "kind": "editorial",
      "section": "Energy expenditure",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Energy estimate components shown in a ring",
      "file": "assets/editorial/art-01.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "b782ce83d48b7f9938052625888f81d54b0371dc15e65d665458bbd0bb5ac1a8",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-01-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "2c41c98c01fd30db36907c1477175c9e15c4eb61f76a3f953d8c0ccc7e01cf97",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-02",
      "kind": "editorial",
      "section": "Daily protein",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Protein portions on an illustrated plate",
      "file": "assets/editorial/art-02.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "d6c95f45f704a2d07bbf2c5287e5eec71b491ffe1ca172a6cc7494610362fb8a",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-02-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "8e94c37952628b41893c2590a59e9beebd1706374cc673e5c4d75990464d79dd",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-03",
      "kind": "editorial",
      "section": "Choose a phase",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Three illustrative cut, maintain and build paths",
      "file": "assets/editorial/art-03.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "a00227fc4f3d3e088e63391259a8eee570adbd528502ff14e9d6ec7f68380ead",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-03-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "46e855f14d93465931b3a519600846cbb6fc6bd81823daef15aa61f38db02364",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-04",
      "kind": "editorial",
      "section": "Keep showing up",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Three weeks on a tracking calendar",
      "file": "assets/editorial/art-04.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "e4684e8caf267bd73b04cee84aff6962f8bb915eb4d8a4975a1cc99cbf55224b",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-04-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "bfe941ecaea2588a052a1631a32efa8ae722fe2c4ffabfd7bbccb426dbdb6e73",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-05",
      "kind": "editorial",
      "section": "Meal prep",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Three meal prep containers",
      "file": "assets/editorial/art-05.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "1753cc4bbca10037644bb44bd674d78cc8e82f2eef412a6c6d1e245228665922",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-05-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "81c5b22ad270617b387e7e98c2f3ae5e793d5224881eabf6fc5b46050cf92d79",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-06",
      "kind": "editorial",
      "section": "Hold or adjust",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Two paths after evidence review",
      "file": "assets/editorial/art-06.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "5c858fbd62c502286314b70954f14ae8fd50c48c03b3cd4d7edfdf72578eba10",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-06-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "b222eac70f640682f6d3e95e24e12a752c75b5439a0d697c6fd65c8b90d905fe",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-07",
      "kind": "editorial",
      "section": "Plan and execution",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Target and recorded intake traces",
      "file": "assets/editorial/art-07.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "60d7748d58aefb225c3d1cdfee6307223d88de9e772807e3be3bd80517f6a64e",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-07-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "8a92b86d20461acaf54b423d94224352947c0f42ff1e922242f5175de047d8f9",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-08",
      "kind": "editorial",
      "section": "Missing is unknown",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Calendar with missing observations",
      "file": "assets/editorial/art-08.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "f5657a63e783f6c9f9c423f1de3eebc9e412b8be493b2d731473b13d025e52b1",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-08-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "e7861f18e124594b03411e0853a50942bf532aa17c12c47fd51a1d19bd76455a",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-09",
      "kind": "editorial",
      "section": "Read the trend",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Noisy observations and a trend line",
      "file": "assets/editorial/art-09.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "7c8a652c936ab6e1fb6ffcba55ff36a72ea3186dacf8d5523c73f1921bac2d56",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-09-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "199a9bea55212a65675aa2020b1f17b9e6d8a2365716023b751d5cfa7b3c98eb",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-10",
      "kind": "editorial",
      "section": "Manual or calculator",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Two adjacent planning input cards",
      "file": "assets/editorial/art-10.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "57af95a24f71e35523b17f23ac9176f691646eae00e92cd5fa077ce4a462eac3",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-10-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "6a40727be31a11bc5fc5d971971d7b05683e9f12d153cfe22a13d4bacf7050ed",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-11",
      "kind": "editorial",
      "section": "Observed energy needs",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Highlighted observation window",
      "file": "assets/editorial/art-11.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "552556cd81515faf0cd38f3f996c81d3712272eee955dd42ebd8f429f41ede8e",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-11-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "604ea6336fcc0414d698177798192676a1c035358bff51009a303070c1dd6604",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-12",
      "kind": "editorial",
      "section": "Historical context",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Two periods with different target lines",
      "file": "assets/editorial/art-12.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "33dd9b6070326077c870e79f16b51347e8fc8f75a06f3d91848b105b963b621e",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-12-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "182d3d3cc725f5b86f3a8b732349acaeb577a42a28b717502d9cc13c194f147c",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-13",
      "kind": "editorial",
      "section": "Separate the signals",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Variable observations against a trend",
      "file": "assets/editorial/art-13.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "422b043e08fc348427e9ff0b3373fafb0f1660b167c9db6545bbcf7355cd50ae",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-13-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "d5667fe4580cc3f02be23961f627f8e88cf52c72ca8c5c5944dd1e33035b5c10",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-14",
      "kind": "editorial",
      "section": "Macro balance",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Illustrative nutrient sectors on a plate",
      "file": "assets/editorial/art-14.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "56baa30affca79133b0fee479045420e0d86d2b50a8968ecffeb12811b2f086c",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-14-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "9e709094119f98ee76eb45a26ed1c850fda8aaffff3ced56243b7d2985dc271c",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-15",
      "kind": "editorial",
      "section": "Modular meals",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Ingredients arranged into meal combinations",
      "file": "assets/editorial/art-15.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "dce04634b0751fd0f148c18ef72d45ec7a0a8596a57bac5ff3cfcbc886ce792b",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-15-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "e57122941760a00c4363c239f22dce37295d85aadbf5ae88a92519303996ea38",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    },
    {
      "id": "ART-16",
      "kind": "editorial",
      "section": "Thirty-day review",
      "rights": "Original fitmacros editorial illustration; no third-party imagery",
      "alt": "Thirty-day calendar and summary chart",
      "file": "assets/editorial/art-16.webp",
      "width": 1200,
      "height": 760,
      "decodeEvidence": {
        "sha256": "0159d2cb2ec97d7f4e88eb9804de783f712dbe0d8a5dd15c79c786dd7fe4d069",
        "width": 1200,
        "height": 760,
        "decoder": "Pillow actual WebP decode"
      },
      "variants": [
        {
          "file": "assets/editorial/art-16-600.webp",
          "width": 600,
          "height": 380,
          "decodeEvidence": {
            "sha256": "24083ccaa8824c1e111acf8f6c0a7f157f996cf92d2f5b9180de89c0810f176f",
            "width": 600,
            "height": 380,
            "decoder": "Pillow actual WebP decode"
          }
        }
      ]
    }
  ],
  "fonts": [
    {
      "family": "Work Sans",
      "file": "assets/fonts/work-sans.woff2",
      "licenseFile": "assets/fonts/work-sans-ofl.txt",
      "weight": "100 900",
      "style": "normal",
      "license": "SIL Open Font License 1.1",
      "source": "https://github.com/google/fonts/tree/main/ofl/worksans",
      "sha256": "17884c07cd8202efe757fa1b0741fa65e21cc4bc4060bc5f7aa3342c31925614"
    },
    {
      "family": "Manrope",
      "file": "assets/fonts/manrope.woff2",
      "licenseFile": "assets/fonts/manrope-ofl.txt",
      "weight": "200 800",
      "style": "normal",
      "license": "SIL Open Font License 1.1",
      "source": "https://github.com/google/fonts/tree/main/ofl/manrope",
      "sha256": "6fccee8721c35a24e7f129fa1f6dcd5d638a7921b927fdfdc2a93884d278e5ed"
    }
  ],
  "requiredFontFamilies": [
    "Work Sans",
    "Manrope"
  ],
  "articles": [
    {
      "slug": "how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
      "pillarKey": "targets-metabolism",
      "category": "Nutrition fundamentals",
      "title": "How to calculate your TDEE and why most calculators get it wrong",
      "readTime": "6 min read",
      "excerpt": "TDEE is useful as a starting estimate, not a promise. The better question is how to combine a formula, an activity assumption, and real tracking evidence without reacting too quickly.",
      "publishedAt": "2026-08-05",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "mifflin-1990-ree-equation",
          "title": "A new predictive equation for resting energy expenditure in healthy individuals",
          "publisher": "The American Journal of Clinical Nutrition",
          "year": "1990",
          "url": "https://pubmed.ncbi.nlm.nih.gov/2305711/",
          "supports": "Derivation of the Mifflin-St Jeor resting energy expenditure equation used as the fitmacros starting estimate."
        },
        {
          "id": "frankenfield-2005-rmr-equations",
          "title": "Comparison of predictive equations for resting metabolic rate in healthy nonobese and obese adults: a systematic review",
          "publisher": "Journal of the American Dietetic Association",
          "year": "2005",
          "url": "https://pubmed.ncbi.nlm.nih.gov/15883556/",
          "supports": "Evidence that predictive resting-metabolic-rate equations are estimates with individual error, including comparative performance of Mifflin-St Jeor."
        },
        {
          "id": "hall-2012-energy-balance",
          "title": "Energy balance and its components: implications for body weight regulation",
          "publisher": "The American Journal of Clinical Nutrition",
          "year": "2012",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
          "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
        },
        {
          "id": "hall-guo-2017-body-weight-regulation",
          "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
          "publisher": "Gastroenterology",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
          "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
        }
      ],
      "relatedSlugs": [
        "when-to-adjust-your-targets-and-when-to-stay-the-course",
        "what-observed-tdee-means-and-when-you-should-not-trust-it-yet",
        "manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense"
      ],
      "publisher": "fitmacros",
      "asset": "ART-01",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "What TDEE is — and what it is not",
        "Worked example: from Mifflin-St Jeor to a starting TDEE",
        "Activity multipliers are useful categories, not measurements",
        "Formula TDEE and observed TDEE answer different questions",
        "Worked evidence window: what two to three weeks can tell you",
        "Decision framework: hold, review, or adjust",
        "Common mistakes that make a good estimate look bad",
        "When not to adjust the estimate",
        "How fitmacros interprets TDEE"
      ],
      "aliases": [
        "targets metabolism"
      ]
    },
    {
      "slug": "how-much-protein-do-you-actually-need-per-day",
      "pillarKey": "meals-macros",
      "category": "Protein targets",
      "title": "How much protein do you actually need per day",
      "readTime": "6 min read",
      "excerpt": "Protein targets should be evidence-aware and practical. For resistance-trained adults, a useful range is more helpful than pretending one exact gram target applies to everyone.",
      "publishedAt": "2026-08-05",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "morton-2018-protein-meta-analysis",
          "title": "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults",
          "publisher": "British Journal of Sports Medicine",
          "year": "2018",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28698222/",
          "supports": "Protein intake and resistance-training outcomes, including the pooled intake breakpoint reported in the meta-analysis."
        },
        {
          "id": "helms-2014-protein-caloric-restriction",
          "title": "A systematic review of dietary protein during caloric restriction in resistance trained lean athletes: a case for higher intakes",
          "publisher": "International Journal of Sport Nutrition and Exercise Metabolism",
          "year": "2014",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24092765/",
          "supports": "Higher protein considerations during energy restriction in lean, resistance-trained athletes."
        },
        {
          "id": "kerksick-2017-nutrient-timing",
          "title": "International society of sports nutrition position stand: nutrient timing",
          "publisher": "Journal of the International Society of Sports Nutrition",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28919842/",
          "supports": "Total daily protein intake and practical protein distribution considerations for exercising adults."
        }
      ],
      "relatedSlugs": [
        "cutting-vs-bulking-vs-maintenance-how-to-choose-and-how-long-to-stay",
        "meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
        "manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense"
      ],
      "publisher": "fitmacros",
      "asset": "ART-02",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Start with an evidence range, not a magic number",
        "Worked examples: what grams per kilogram look like in real numbers",
        "A deficit changes the context, not the laws of protein",
        "Maintenance and gaining phases usually need less defensive planning",
        "Worked meal distribution: make the daily target easier to hit",
        "Decision framework: choose a target you can actually execute",
        "Common protein-tracking mistakes",
        "When not to chase a higher protein number",
        "How fitmacros approaches protein targets"
      ],
      "aliases": [
        "meals macros"
      ]
    },
    {
      "slug": "cutting-vs-bulking-vs-maintenance-how-to-choose-and-how-long-to-stay",
      "pillarKey": "planning-trends",
      "category": "Planning phases",
      "title": "Cutting vs bulking vs maintenance: how to choose and how long to stay",
      "readTime": "7 min read",
      "excerpt": "Cut, gain, and maintenance are different planning directions, not identities. Choose the phase that matches your goal, evidence, recovery, and ability to execute it consistently.",
      "publishedAt": "2026-08-05",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "aragon-2017-diets-body-composition",
          "title": "International society of sports nutrition position stand: diets and body composition",
          "publisher": "Journal of the International Society of Sports Nutrition",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28630601/",
          "supports": "Dietary approaches to changing body composition and the importance of sustainable energy-balance strategies."
        },
        {
          "id": "garthe-2011-weight-loss-rate",
          "title": "Effect of two different weight-loss rates on body composition and strength and power-related performance in elite athletes",
          "publisher": "International Journal of Sport Nutrition and Exercise Metabolism",
          "year": "2011",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21558571/",
          "supports": "A controlled comparison of slower and faster weight-loss rates in athletes and their body-composition/performance outcomes."
        },
        {
          "id": "helms-2014-protein-caloric-restriction",
          "title": "A systematic review of dietary protein during caloric restriction in resistance trained lean athletes: a case for higher intakes",
          "publisher": "International Journal of Sport Nutrition and Exercise Metabolism",
          "year": "2014",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24092765/",
          "supports": "Higher protein considerations during energy restriction in lean, resistance-trained athletes."
        },
        {
          "id": "hall-guo-2017-body-weight-regulation",
          "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
          "publisher": "Gastroenterology",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
          "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
        }
      ],
      "relatedSlugs": [
        "how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
        "when-to-adjust-your-targets-and-when-to-stay-the-course",
        "manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense",
        "why-historical-targets-matter-when-reviewing-old-food-logs"
      ],
      "publisher": "fitmacros",
      "asset": "ART-03",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Define the job of each phase before choosing one",
        "Decision framework: which phase fits the current situation?",
        "Worked example: the same person, three different directions",
        "Aggressive versus moderate changes: faster is not automatically better",
        "How long should a phase last?",
        "Entry and exit signals are more useful than arbitrary dates",
        "Why maintenance is an active phase, not a failure to choose",
        "Common phase-selection mistakes",
        "When not to switch phases",
        "How fitmacros handles phase transitions"
      ],
      "aliases": [
        "planning trends"
      ]
    },
    {
      "slug": "why-most-macro-trackers-quit-in-week-three-and-how-to-not-be-one-of-them",
      "pillarKey": "execution-adherence",
      "category": "Adherence",
      "title": "Why most macro trackers quit in week three and how to not be one of them",
      "readTime": "6 min read",
      "excerpt": "“Week three” is a useful shorthand for the point when novelty fades. The real problem is not a scientific deadline; it is whether the logging workflow still feels worth repeating.",
      "publishedAt": "2026-08-05",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "burke-2011-self-monitoring-review",
          "title": "Self-monitoring in weight loss: a systematic review of the literature",
          "publisher": "Journal of the American Dietetic Association",
          "year": "2011",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
          "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
        },
        {
          "id": "burke-2012-mhealth-self-monitoring",
          "title": "Using mHealth technology to enhance self-monitoring for weight loss: a randomized trial",
          "publisher": "American Journal of Preventive Medicine",
          "year": "2012",
          "url": "https://pubmed.ncbi.nlm.nih.gov/22704741/",
          "supports": "Use of electronic dietary self-monitoring and feedback as part of a longer-term behavioral intervention."
        }
      ],
      "relatedSlugs": [
        "meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
        "why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
        "how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent"
      ],
      "publisher": "fitmacros",
      "asset": "ART-04",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "The real friction audit: where does tracking slow you down?",
        "Minimum viable logging day: preserve the habit before perfecting it",
        "Worked example: turn a five-minute lunch log into a reusable action",
        "Repeat meals are leverage, not a requirement to eat identically",
        "Recovery plan: what to do after a missed meal or missed day",
        "Incomplete logs should lower confidence, not count as failed adherence",
        "Decision framework: simplify before you quit",
        "Common mistakes that make tracking emotionally expensive",
        "When not to push harder",
        "How fitmacros is designed to reduce tracking friction"
      ],
      "aliases": [
        "execution adherence"
      ]
    },
    {
      "slug": "meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
      "pillarKey": "meals-macros",
      "category": "Meal prep",
      "title": "Meal prep for macro tracking: the approach that actually saves time",
      "readTime": "6 min read",
      "excerpt": "The best meal prep system does two jobs at once: it makes eating easier and makes repeated logging easier. Build reusable meal modules instead of chasing a perfect seven-day menu.",
      "publishedAt": "2026-08-05",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "ducrot-2017-meal-planning",
          "title": "Meal planning is associated with food variety, diet quality and body weight status in a large sample of French adults",
          "publisher": "International Journal of Behavioral Nutrition and Physical Activity",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28153017/",
          "supports": "Observational evidence linking meal planning with food variety and diet quality; association does not establish causation."
        },
        {
          "id": "burke-2011-self-monitoring-review",
          "title": "Self-monitoring in weight loss: a systematic review of the literature",
          "publisher": "Journal of the American Dietetic Association",
          "year": "2011",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
          "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
        }
      ],
      "relatedSlugs": [
        "why-most-macro-trackers-quit-in-week-three-and-how-to-not-be-one-of-them",
        "how-much-protein-do-you-actually-need-per-day",
        "why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence"
      ],
      "publisher": "fitmacros",
      "asset": "ART-05",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Build meal templates from modules, not rigid menus",
        "Worked macro example: protect the protein anchor, then adjust the modules",
        "Two prep styles: batch meals versus component prep",
        "Shopping and prep workflow: make the next meal obvious",
        "Bulk cooking math: divide the recipe, not your attention",
        "Leftovers and flexible meals: plan for variation instead of fighting it",
        "Decision framework: which meals deserve a template?",
        "Common meal-prep mistakes",
        "When not to meal-prep harder",
        "How fitmacros connects meal prep to tracking"
      ],
      "aliases": [
        "meals macros"
      ]
    },
    {
      "slug": "when-to-adjust-your-targets-and-when-to-stay-the-course",
      "pillarKey": "planning-trends",
      "category": "Adjustments",
      "title": "When to adjust your targets and when to stay the course",
      "readTime": "7 min read",
      "excerpt": "A target should change because reliable evidence says the plan deserves review — not because one weigh-in, one difficult day, or one incomplete week created anxiety.",
      "publishedAt": "2026-08-05",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "hall-guo-2017-body-weight-regulation",
          "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
          "publisher": "Gastroenterology",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
          "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
        },
        {
          "id": "hall-2012-energy-balance",
          "title": "Energy balance and its components: implications for body weight regulation",
          "publisher": "The American Journal of Clinical Nutrition",
          "year": "2012",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
          "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
        },
        {
          "id": "self-weighing-2016-systematic-review",
          "title": "Self-weighing in weight management interventions: a systematic review of literature",
          "publisher": "Obesity Reviews",
          "year": "2016",
          "url": "https://pubmed.ncbi.nlm.nih.gov/26896865/",
          "supports": "Evidence on regular self-weighing as one component of weight-management interventions rather than a stand-alone diagnosis of progress."
        },
        {
          "id": "burke-2011-self-monitoring-review",
          "title": "Self-monitoring in weight loss: a systematic review of the literature",
          "publisher": "Journal of the American Dietetic Association",
          "year": "2011",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
          "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
        }
      ],
      "relatedSlugs": [
        "how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
        "how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
        "how-to-read-a-weight-trend-without-overreacting-to-daily-scale-changes",
        "why-historical-targets-matter-when-reviewing-old-food-logs"
      ],
      "publisher": "fitmacros",
      "asset": "ART-06",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Start with the plan-versus-execution diagnosis",
        "Worked example: same scale result, two different decisions",
        "Logging coverage is part of the evidence, not a side note",
        "Weight trends are useful only when you respect their noise",
        "Historical targets matter before you judge old days",
        "Small adjustment example: change one lever and hold it",
        "Decision framework: when the evidence supports a target review",
        "Common mistakes before an adjustment",
        "When not to act",
        "Manual targets remain user-owned",
        "How fitmacros decides whether to hold or review"
      ],
      "aliases": [
        "planning trends"
      ]
    },
    {
      "slug": "how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
      "pillarKey": "execution-adherence",
      "category": "Adjustments",
      "title": "How to tell whether your calorie target is wrong or your execution is inconsistent",
      "readTime": "7 min read",
      "excerpt": "A stalled result does not automatically mean the target is wrong. Separate plan quality from execution quality first, then decide whether to hold, simplify, or review the calorie target.",
      "publishedAt": "2026-08-24",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "hall-2012-energy-balance",
          "title": "Energy balance and its components: implications for body weight regulation",
          "publisher": "The American Journal of Clinical Nutrition",
          "year": "2012",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
          "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
        },
        {
          "id": "hall-guo-2017-body-weight-regulation",
          "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
          "publisher": "Gastroenterology",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
          "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
        },
        {
          "id": "burke-2011-self-monitoring-review",
          "title": "Self-monitoring in weight loss: a systematic review of the literature",
          "publisher": "Journal of the American Dietetic Association",
          "year": "2011",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
          "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
        },
        {
          "id": "burrows-2019-dietary-assessment-dlw-review",
          "title": "Validity of Dietary Assessment Methods When Compared to the Method of Doubly Labeled Water: A Systematic Review in Adults",
          "publisher": "Frontiers in Endocrinology",
          "year": "2019",
          "url": "https://pubmed.ncbi.nlm.nih.gov/31920966/",
          "supports": "Systematic-review evidence that common self-reported dietary methods can misreport energy intake relative to doubly labeled water, supporting cautious interpretation of incomplete or self-reported intake data."
        }
      ],
      "relatedSlugs": [
        "when-to-adjust-your-targets-and-when-to-stay-the-course",
        "why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
        "what-observed-tdee-means-and-when-you-should-not-trust-it-yet",
        "how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong"
      ],
      "publisher": "fitmacros",
      "asset": "ART-07",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "The same flat trend can mean different things",
        "Define plan quality and execution quality separately",
        "Worked example: four plan-versus-execution cases",
        "Decision framework: diagnose before changing calories",
        "What would change the conclusion?",
        "Common mistakes in plan-versus-execution reviews",
        "When not to act",
        "How fitmacros separates plan quality from execution quality"
      ],
      "aliases": [
        "execution adherence"
      ]
    },
    {
      "slug": "why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
      "pillarKey": "execution-adherence",
      "category": "Adherence",
      "title": "Why incomplete food logging should lower confidence, not count as failed adherence",
      "readTime": "7 min read",
      "excerpt": "An unlogged meal does not tell you how many calories were eaten. Missing data should reduce confidence about intake while remaining separate from the question of whether the logging habit itself was consistent.",
      "publishedAt": "2026-08-24",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "burke-2011-self-monitoring-review",
          "title": "Self-monitoring in weight loss: a systematic review of the literature",
          "publisher": "Journal of the American Dietetic Association",
          "year": "2011",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
          "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
        },
        {
          "id": "burke-2012-mhealth-self-monitoring",
          "title": "Using mHealth technology to enhance self-monitoring for weight loss: a randomized trial",
          "publisher": "American Journal of Preventive Medicine",
          "year": "2012",
          "url": "https://pubmed.ncbi.nlm.nih.gov/22704741/",
          "supports": "Use of electronic dietary self-monitoring and feedback as part of a longer-term behavioral intervention."
        },
        {
          "id": "burrows-2019-dietary-assessment-dlw-review",
          "title": "Validity of Dietary Assessment Methods When Compared to the Method of Doubly Labeled Water: A Systematic Review in Adults",
          "publisher": "Frontiers in Endocrinology",
          "year": "2019",
          "url": "https://pubmed.ncbi.nlm.nih.gov/31920966/",
          "supports": "Systematic-review evidence that common self-reported dietary methods can misreport energy intake relative to doubly labeled water, supporting cautious interpretation of incomplete or self-reported intake data."
        }
      ],
      "relatedSlugs": [
        "how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
        "why-most-macro-trackers-quit-in-week-three-and-how-to-not-be-one-of-them",
        "when-to-adjust-your-targets-and-when-to-stay-the-course"
      ],
      "publisher": "fitmacros",
      "asset": "ART-08",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Logging adherence and nutrition adherence are not the same thing",
        "Why self-reported intake deserves an uncertainty label",
        "Worked example: a seven-day week with two missing evenings",
        "Decision framework: what incomplete data can and cannot tell you",
        "What would change the conclusion?",
        "Common mistakes with missing food logs",
        "When not to act",
        "How fitmacros handles logging reliability"
      ],
      "aliases": [
        "execution adherence"
      ]
    },
    {
      "slug": "how-to-read-a-weight-trend-without-overreacting-to-daily-scale-changes",
      "pillarKey": "planning-trends",
      "category": "Adjustments",
      "title": "How to read a weight trend without overreacting to daily scale changes",
      "readTime": "7 min read",
      "excerpt": "Daily scale weight is noisy. A useful trend comes from repeated measurements, consistent conditions, and enough time to separate short-term water and glycogen changes from a persistent direction.",
      "publishedAt": "2026-08-24",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "hall-2012-energy-balance",
          "title": "Energy balance and its components: implications for body weight regulation",
          "publisher": "The American Journal of Clinical Nutrition",
          "year": "2012",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
          "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
        },
        {
          "id": "hall-guo-2017-body-weight-regulation",
          "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
          "publisher": "Gastroenterology",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
          "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
        },
        {
          "id": "self-weighing-2016-systematic-review",
          "title": "Self-weighing in weight management interventions: a systematic review of literature",
          "publisher": "Obesity Reviews",
          "year": "2016",
          "url": "https://pubmed.ncbi.nlm.nih.gov/26896865/",
          "supports": "Evidence on regular self-weighing as one component of weight-management interventions rather than a stand-alone diagnosis of progress."
        },
        {
          "id": "shiose-2022-glycogen-hydration-review",
          "title": "Muscle Glycogen Assessment and Relationship with Body Hydration Status: A Narrative Review",
          "publisher": "Nutrients",
          "year": "2022",
          "url": "https://pubmed.ncbi.nlm.nih.gov/36615811/",
          "supports": "Review of muscle glycogen and body-water relationships, supporting the caution that short-term scale changes can reflect glycogen-associated hydration changes rather than only body-fat change."
        }
      ],
      "relatedSlugs": [
        "when-to-adjust-your-targets-and-when-to-stay-the-course",
        "what-observed-tdee-means-and-when-you-should-not-trust-it-yet",
        "how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent"
      ],
      "publisher": "fitmacros",
      "asset": "ART-09",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Why one weigh-in is weak evidence",
        "Use consistent conditions to reduce avoidable noise",
        "Worked example: the trend can fall while individual days rise",
        "Decision framework: read direction, maturity, and context",
        "What would change the conclusion?",
        "Common mistakes when reading scale data",
        "When not to act",
        "How fitmacros interprets weight evidence"
      ],
      "aliases": [
        "planning trends"
      ]
    },
    {
      "slug": "manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense",
      "pillarKey": "targets-metabolism",
      "category": "Planning phases",
      "title": "Manual macro targets vs calculator recommendations: when each makes sense",
      "readTime": "7 min read",
      "excerpt": "A calculator recommendation is a starting model. A manual target is a user-owned plan. The right choice depends on why the target exists, how defensible it is, and what evidence you plan to use to review it.",
      "publishedAt": "2026-08-24",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "mifflin-1990-ree-equation",
          "title": "A new predictive equation for resting energy expenditure in healthy individuals",
          "publisher": "The American Journal of Clinical Nutrition",
          "year": "1990",
          "url": "https://pubmed.ncbi.nlm.nih.gov/2305711/",
          "supports": "Derivation of the Mifflin-St Jeor resting energy expenditure equation used as the fitmacros starting estimate."
        },
        {
          "id": "frankenfield-2005-rmr-equations",
          "title": "Comparison of predictive equations for resting metabolic rate in healthy nonobese and obese adults: a systematic review",
          "publisher": "Journal of the American Dietetic Association",
          "year": "2005",
          "url": "https://pubmed.ncbi.nlm.nih.gov/15883556/",
          "supports": "Evidence that predictive resting-metabolic-rate equations are estimates with individual error, including comparative performance of Mifflin-St Jeor."
        },
        {
          "id": "morton-2018-protein-meta-analysis",
          "title": "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults",
          "publisher": "British Journal of Sports Medicine",
          "year": "2018",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28698222/",
          "supports": "Protein intake and resistance-training outcomes, including the pooled intake breakpoint reported in the meta-analysis."
        },
        {
          "id": "aragon-2017-diets-body-composition",
          "title": "International society of sports nutrition position stand: diets and body composition",
          "publisher": "Journal of the International Society of Sports Nutrition",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28630601/",
          "supports": "Dietary approaches to changing body composition and the importance of sustainable energy-balance strategies."
        }
      ],
      "relatedSlugs": [
        "how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
        "when-to-adjust-your-targets-and-when-to-stay-the-course",
        "how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent"
      ],
      "publisher": "fitmacros",
      "asset": "ART-10",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "What a calculator recommendation is good for",
        "What a manual target is good for",
        "Worked example: same calories, different macro priorities",
        "Decision framework: recommendation or manual ownership?",
        "What would change the conclusion?",
        "Common mistakes with manual and recommended targets",
        "When not to act",
        "How fitmacros preserves target ownership"
      ],
      "aliases": [
        "targets metabolism"
      ]
    },
    {
      "slug": "what-observed-tdee-means-and-when-you-should-not-trust-it-yet",
      "pillarKey": "targets-metabolism",
      "category": "Nutrition fundamentals",
      "title": "What observed TDEE means — and when you should not trust it yet",
      "readTime": "8 min read",
      "excerpt": "Observed TDEE can personalize a formula with real tracking evidence, but only when intake and weight data are mature enough. Weak coverage should send the analysis back to the formula baseline, not create false precision.",
      "publishedAt": "2026-08-24",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "hall-2012-energy-balance",
          "title": "Energy balance and its components: implications for body weight regulation",
          "publisher": "The American Journal of Clinical Nutrition",
          "year": "2012",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
          "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
        },
        {
          "id": "hall-guo-2017-body-weight-regulation",
          "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
          "publisher": "Gastroenterology",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
          "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
        },
        {
          "id": "burrows-2019-dietary-assessment-dlw-review",
          "title": "Validity of Dietary Assessment Methods When Compared to the Method of Doubly Labeled Water: A Systematic Review in Adults",
          "publisher": "Frontiers in Endocrinology",
          "year": "2019",
          "url": "https://pubmed.ncbi.nlm.nih.gov/31920966/",
          "supports": "Systematic-review evidence that common self-reported dietary methods can misreport energy intake relative to doubly labeled water, supporting cautious interpretation of incomplete or self-reported intake data."
        },
        {
          "id": "self-weighing-2016-systematic-review",
          "title": "Self-weighing in weight management interventions: a systematic review of literature",
          "publisher": "Obesity Reviews",
          "year": "2016",
          "url": "https://pubmed.ncbi.nlm.nih.gov/26896865/",
          "supports": "Evidence on regular self-weighing as one component of weight-management interventions rather than a stand-alone diagnosis of progress."
        }
      ],
      "relatedSlugs": [
        "how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
        "how-to-read-a-weight-trend-without-overreacting-to-daily-scale-changes",
        "why-incomplete-food-logging-should-lower-confidence-not-count-as-failed-adherence",
        "when-to-adjust-your-targets-and-when-to-stay-the-course"
      ],
      "publisher": "fitmacros",
      "asset": "ART-11",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "The basic intuition behind observed TDEE",
        "Worked example: stable trend versus incomplete evidence",
        "Why the weight window needs distribution, not just volume",
        "Decision framework: when observed TDEE earns more trust",
        "What would change the conclusion?",
        "Common mistakes with observed TDEE",
        "When not to act",
        "How fitmacros guards observed TDEE"
      ],
      "aliases": [
        "targets metabolism"
      ]
    },
    {
      "slug": "why-historical-targets-matter-when-reviewing-old-food-logs",
      "pillarKey": "planning-trends",
      "category": "Planning phases",
      "title": "Why historical targets matter when reviewing old food logs",
      "readTime": "7 min read",
      "excerpt": "A past day should be judged against the target that was active on that day. Applying today’s calories and macros to old logs can rewrite the meaning of an earlier phase and create false adherence problems.",
      "publishedAt": "2026-08-24",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "hall-2012-energy-balance",
          "title": "Energy balance and its components: implications for body weight regulation",
          "publisher": "The American Journal of Clinical Nutrition",
          "year": "2012",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
          "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
        },
        {
          "id": "burke-2011-self-monitoring-review",
          "title": "Self-monitoring in weight loss: a systematic review of the literature",
          "publisher": "Journal of the American Dietetic Association",
          "year": "2011",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
          "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
        }
      ],
      "relatedSlugs": [
        "manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense",
        "when-to-adjust-your-targets-and-when-to-stay-the-course",
        "how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
        "cutting-vs-bulking-vs-maintenance-how-to-choose-and-how-long-to-stay"
      ],
      "publisher": "fitmacros",
      "asset": "ART-12",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Targets are time-dependent context",
        "Worked example: a mid-month target change",
        "Calories are not the only target that can change",
        "Decision framework: what to use when reviewing an old day",
        "What would change the conclusion?",
        "Common mistakes in historical review",
        "When not to act",
        "How fitmacros preserves historical target context"
      ],
      "aliases": [
        "planning trends"
      ]
    },
    {
      "slug": "plateau-water-weight-or-logging-noise-what-to-check-before-changing-calories",
      "pillarKey": "planning-trends",
      "category": "Adjustments",
      "title": "Plateau, water weight, or logging noise: what to check before changing calories",
      "readTime": "7 min read",
      "excerpt": "A flat scale does not automatically mean your calorie target has stopped working. Check trend maturity, logging coverage, recent routine changes, and target execution before changing the plan.",
      "publishedAt": "2026-08-24",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "hall-2012-energy-balance",
          "title": "Energy balance and its components: implications for body weight regulation",
          "publisher": "The American Journal of Clinical Nutrition",
          "year": "2012",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
          "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
        },
        {
          "id": "hall-guo-2017-body-weight-regulation",
          "title": "Obesity Energetics: Body Weight Regulation and the Effects of Diet Composition",
          "publisher": "Gastroenterology",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28193517/",
          "supports": "Dynamic body-weight regulation and why short-term weight response should not be treated as a simple static calorie equation."
        },
        {
          "id": "shiose-2022-glycogen-hydration-review",
          "title": "Muscle Glycogen Assessment and Relationship with Body Hydration Status: A Narrative Review",
          "publisher": "Nutrients",
          "year": "2022",
          "url": "https://pubmed.ncbi.nlm.nih.gov/36615811/",
          "supports": "Review of muscle glycogen and body-water relationships, supporting the caution that short-term scale changes can reflect glycogen-associated hydration changes rather than only body-fat change."
        },
        {
          "id": "burrows-2019-dietary-assessment-dlw-review",
          "title": "Validity of Dietary Assessment Methods When Compared to the Method of Doubly Labeled Water: A Systematic Review in Adults",
          "publisher": "Frontiers in Endocrinology",
          "year": "2019",
          "url": "https://pubmed.ncbi.nlm.nih.gov/31920966/",
          "supports": "Systematic-review evidence that common self-reported dietary methods can misreport energy intake relative to doubly labeled water, supporting cautious interpretation of incomplete or self-reported intake data."
        },
        {
          "id": "self-weighing-2016-systematic-review",
          "title": "Self-weighing in weight management interventions: a systematic review of literature",
          "publisher": "Obesity Reviews",
          "year": "2016",
          "url": "https://pubmed.ncbi.nlm.nih.gov/26896865/",
          "supports": "Evidence on regular self-weighing as one component of weight-management interventions rather than a stand-alone diagnosis of progress."
        }
      ],
      "relatedSlugs": [
        "how-to-read-a-weight-trend-without-overreacting-to-daily-scale-changes",
        "how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent",
        "when-to-adjust-your-targets-and-when-to-stay-the-course",
        "a-30-day-macro-review-what-to-look-at-before-changing-your-plan"
      ],
      "publisher": "fitmacros",
      "asset": "ART-13",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Start by defining what you mean by a plateau",
        "Worked example: the same flat scale, three different explanations",
        "Decision framework: check these four layers in order",
        "What would change the conclusion?",
        "Common mistakes before changing calories",
        "When not to act",
        "How fitmacros distinguishes plateau from noise"
      ],
      "aliases": [
        "planning trends"
      ]
    },
    {
      "slug": "protein-is-on-target-but-calories-are-not-how-macro-crowding-happens",
      "pillarKey": "meals-macros",
      "category": "Macro tradeoffs",
      "title": "Protein is on target but calories are not: how macro crowding happens",
      "readTime": "6 min read",
      "excerpt": "Hitting protein does not guarantee the full calorie plan is aligned. Fat and carbohydrate choices can crowd the remaining budget even when protein is exactly where you want it.",
      "publishedAt": "2026-08-24",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "morton-2018-protein-meta-analysis",
          "title": "A systematic review, meta-analysis and meta-regression of the effect of protein supplementation on resistance training-induced gains in muscle mass and strength in healthy adults",
          "publisher": "British Journal of Sports Medicine",
          "year": "2018",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28698222/",
          "supports": "Protein intake and resistance-training outcomes, including the pooled intake breakpoint reported in the meta-analysis."
        },
        {
          "id": "helms-2014-protein-caloric-restriction",
          "title": "A systematic review of dietary protein during caloric restriction in resistance trained lean athletes: a case for higher intakes",
          "publisher": "International Journal of Sport Nutrition and Exercise Metabolism",
          "year": "2014",
          "url": "https://pubmed.ncbi.nlm.nih.gov/24092765/",
          "supports": "Higher protein considerations during energy restriction in lean, resistance-trained athletes."
        },
        {
          "id": "aragon-2017-diets-body-composition",
          "title": "International society of sports nutrition position stand: diets and body composition",
          "publisher": "Journal of the International Society of Sports Nutrition",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28630601/",
          "supports": "Dietary approaches to changing body composition and the importance of sustainable energy-balance strategies."
        }
      ],
      "relatedSlugs": [
        "how-much-protein-do-you-actually-need-per-day",
        "meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
        "how-to-build-repeat-meals-without-eating-the-exact-same-thing-every-day",
        "manual-macro-targets-vs-calculator-recommendations-when-each-makes-sense"
      ],
      "publisher": "fitmacros",
      "asset": "ART-14",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Why macro crowding happens",
        "Worked example: protein is perfect, but the remaining budget disappears",
        "Decision framework: find the crowded macro instead of blaming the last meal",
        "What would change the conclusion?",
        "Common mistakes when protein is the only number you watch",
        "When not to act",
        "How fitmacros interprets macro tradeoffs"
      ],
      "aliases": [
        "meals macros"
      ]
    },
    {
      "slug": "how-to-build-repeat-meals-without-eating-the-exact-same-thing-every-day",
      "pillarKey": "meals-macros",
      "category": "Meal systems",
      "title": "How to build repeat meals without eating the exact same thing every day",
      "readTime": "6 min read",
      "excerpt": "Repeat meals work best as templates, not identical plates. Keep a stable protein anchor and swap compatible carbohydrate, fat, produce, and flavor modules around it.",
      "publishedAt": "2026-08-24",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "ducrot-2017-meal-planning",
          "title": "Meal planning is associated with food variety, diet quality and body weight status in a large sample of French adults",
          "publisher": "International Journal of Behavioral Nutrition and Physical Activity",
          "year": "2017",
          "url": "https://pubmed.ncbi.nlm.nih.gov/28153017/",
          "supports": "Observational evidence linking meal planning with food variety and diet quality; association does not establish causation."
        },
        {
          "id": "burke-2011-self-monitoring-review",
          "title": "Self-monitoring in weight loss: a systematic review of the literature",
          "publisher": "Journal of the American Dietetic Association",
          "year": "2011",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
          "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
        },
        {
          "id": "burke-2012-mhealth-self-monitoring",
          "title": "Using mHealth technology to enhance self-monitoring for weight loss: a randomized trial",
          "publisher": "American Journal of Preventive Medicine",
          "year": "2012",
          "url": "https://pubmed.ncbi.nlm.nih.gov/22704741/",
          "supports": "Use of electronic dietary self-monitoring and feedback as part of a longer-term behavioral intervention."
        }
      ],
      "relatedSlugs": [
        "meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
        "how-much-protein-do-you-actually-need-per-day",
        "protein-is-on-target-but-calories-are-not-how-macro-crowding-happens",
        "why-most-macro-trackers-quit-in-week-three-and-how-to-not-be-one-of-them"
      ],
      "publisher": "fitmacros",
      "asset": "ART-15",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Build the template around a protein anchor",
        "Worked example: one lunch template, four different meals",
        "Decision framework: choose modules by the gap you need to fill",
        "What would change the conclusion?",
        "Common mistakes that turn repeat meals into rigidity",
        "When not to act",
        "How fitmacros supports repeat meals without requiring repetition"
      ],
      "aliases": [
        "meals macros"
      ]
    },
    {
      "slug": "a-30-day-macro-review-what-to-look-at-before-changing-your-plan",
      "pillarKey": "planning-trends",
      "category": "Review windows",
      "title": "A 30-day macro review: what to look at before changing your plan",
      "readTime": "8 min read",
      "excerpt": "A useful 30-day review looks at coverage, actual intake, weight trend, recurring execution patterns, and target changes before deciding what the next plan should be.",
      "publishedAt": "2026-08-24",
      "updatedAt": "2026-08-24",
      "methodologyKey": "fitmacros-nutrition-guidance",
      "sourceReferences": [
        {
          "id": "hall-2012-energy-balance",
          "title": "Energy balance and its components: implications for body weight regulation",
          "publisher": "The American Journal of Clinical Nutrition",
          "year": "2012",
          "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC3302369/",
          "supports": "Energy-balance components and the dynamic relationship between intake, expenditure, and body-weight change."
        },
        {
          "id": "burke-2011-self-monitoring-review",
          "title": "Self-monitoring in weight loss: a systematic review of the literature",
          "publisher": "Journal of the American Dietetic Association",
          "year": "2011",
          "url": "https://pubmed.ncbi.nlm.nih.gov/21185970/",
          "supports": "Evidence and limitations around dietary self-monitoring, self-weighing, and adherence in behavioral weight-management research."
        },
        {
          "id": "burrows-2019-dietary-assessment-dlw-review",
          "title": "Validity of Dietary Assessment Methods When Compared to the Method of Doubly Labeled Water: A Systematic Review in Adults",
          "publisher": "Frontiers in Endocrinology",
          "year": "2019",
          "url": "https://pubmed.ncbi.nlm.nih.gov/31920966/",
          "supports": "Systematic-review evidence that common self-reported dietary methods can misreport energy intake relative to doubly labeled water, supporting cautious interpretation of incomplete or self-reported intake data."
        },
        {
          "id": "self-weighing-2016-systematic-review",
          "title": "Self-weighing in weight management interventions: a systematic review of literature",
          "publisher": "Obesity Reviews",
          "year": "2016",
          "url": "https://pubmed.ncbi.nlm.nih.gov/26896865/",
          "supports": "Evidence on regular self-weighing as one component of weight-management interventions rather than a stand-alone diagnosis of progress."
        }
      ],
      "relatedSlugs": [
        "when-to-adjust-your-targets-and-when-to-stay-the-course",
        "plateau-water-weight-or-logging-noise-what-to-check-before-changing-calories",
        "why-historical-targets-matter-when-reviewing-old-food-logs",
        "how-to-tell-whether-your-calorie-target-is-wrong-or-your-execution-is-inconsistent"
      ],
      "publisher": "fitmacros",
      "asset": "ART-16",
      "status": "ready",
      "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
      "headings": [
        "Step 1: establish coverage before judging outcomes",
        "Step 2: reconstruct the plan that was active on each day",
        "Worked example: one month, two very different stories",
        "Step 3: separate averages from recurring patterns",
        "Decision framework: what should the next 30 days change?",
        "What would change the conclusion?",
        "Common mistakes in a monthly review",
        "When not to act",
        "How fitmacros approaches a 30-day review"
      ],
      "aliases": [
        "planning trends"
      ]
    }
  ],
  "guides": [
    {
      "slug": "getting-started",
      "title": "Log your first meal",
      "description": "Follow the source-checked iOS path from Log Food to a saved entry.",
      "category": "getting-started",
      "status": "ready",
      "platform": "iOS source preview",
      "version": "0.1.0",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceRefs": [
        {
          "path": "src/ui/LoggingModal.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "app/(main)/today.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "claimIds": [
        "CL-01:ios"
      ],
      "assetIds": [
        "CAP-04"
      ],
      "proofOwner": "Native QA",
      "aliases": [
        "first log",
        "getting started",
        "add food"
      ],
      "headings": [
        "Follow these steps",
        "What to expect",
        "If something goes wrong"
      ],
      "expectedResult": "The source saves the reviewed entry and displays a Food logged success message after the storage update. The actual installed behavior still needs verification.",
      "recovery": "If saving fails, the source keeps the review available and asks you to try again. Check the amount and date before retrying."
    },
    {
      "slug": "search-food",
      "title": "Find a food by name",
      "description": "Use the current iOS search tabs to narrow down your food results.",
      "category": "logging",
      "status": "ready",
      "platform": "iOS source preview",
      "version": "0.1.0",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceRefs": [
        {
          "path": "src/ui/LoggingModal.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/QuickSearch.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/domain/searchResults.mjs",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "claimIds": [
        "CL-01:ios"
      ],
      "assetIds": [
        "CAP-02"
      ],
      "proofOwner": "Native QA",
      "aliases": [
        "search ingredients",
        "food name",
        "manual search"
      ],
      "headings": [
        "Follow these steps",
        "What to expect",
        "If something goes wrong"
      ],
      "expectedResult": "The active source uses distinct query-dependent counts for All, Recents and Favorites. Selecting a result opens review; it does not save the food immediately.",
      "recovery": "If you find no matching records, try a shorter name or return to All. Manual Entry is also present in the initial Log Food screen. No catalog match or availability is guaranteed."
    },
    {
      "slug": "favorites-and-recents",
      "title": "Find favorites and recently logged foods",
      "description": "Revisit a familiar food using the source-defined Favorites and Recents lists.",
      "category": "logging",
      "status": "ready",
      "platform": "iOS source preview",
      "version": "0.1.0",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceRefs": [
        {
          "path": "src/ui/LoggingModal.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/FoodDetailsContent.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "claimIds": [
        "CL-01:ios"
      ],
      "assetIds": [
        "CAP-02"
      ],
      "proofOwner": "Native QA",
      "aliases": [
        "favorite",
        "recent history",
        "saved food"
      ],
      "headings": [
        "Follow these steps",
        "What to expect",
        "If something goes wrong"
      ],
      "expectedResult": "Favorites and recent records are distinct saved identities in the current source. The amount is reviewed again before any new log is saved.",
      "recovery": "If the list is empty, begin with a food search. If a favorite change cannot be saved, the source provides a retry action."
    },
    {
      "slug": "portions-and-serving",
      "title": "Review weight and servings",
      "description": "Understand the individual portion editor in Confirm Food.",
      "category": "logging",
      "status": "ready",
      "platform": "iOS source preview",
      "version": "0.1.0",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceRefs": [
        {
          "path": "src/ui/FoodDetailsContent.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/LoggingModal.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "claimIds": [
        "CL-01:ios"
      ],
      "assetIds": [
        "CAP-03"
      ],
      "proofOwner": "Native QA",
      "aliases": [
        "edit portion",
        "weight",
        "grams",
        "servings"
      ],
      "headings": [
        "Follow these steps",
        "What to expect",
        "If something goes wrong"
      ],
      "expectedResult": "The current source updates the individual review only on Apply. Cancel does not mutate the selected entry.",
      "recovery": "If a portion is invalid, correct the amount and units. The source limits a valid entry to 5,000 g equivalent and requires verified density for volume conversion."
    },
    {
      "slug": "recipes-and-ingredients",
      "title": "Create or edit a dish",
      "description": "Use personal Ingredients and Dishes, with quantities and derived nutrition.",
      "category": "library",
      "status": "ready",
      "platform": "iOS source preview",
      "version": "0.1.0",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceRefs": [
        {
          "path": "app/(main)/library.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "app/library/[category].tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/PersonalLibraryEditor.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "claimIds": [
        "CL-04:ios"
      ],
      "assetIds": [
        "CAP-09"
      ],
      "proofOwner": "Native QA",
      "aliases": [
        "recipe",
        "dish",
        "ingredient weights"
      ],
      "headings": [
        "Follow these steps",
        "What to expect",
        "If something goes wrong"
      ],
      "expectedResult": "The source recalculates derived nutrition from selected ingredient weights and keeps missing source nutrients unknown.",
      "recovery": "If an ingredient is missing, search for another verified source item or create a personal Ingredient with the information you know. Do not replace unknown values with guessed zeros."
    },
    {
      "slug": "nutrition-estimates",
      "title": "Understand portions and nutrition estimates",
      "description": "Understand the serving weight and per-100-gram basis in the personal library.",
      "category": "library",
      "status": "ready",
      "platform": "iOS source preview",
      "version": "0.1.0",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceRefs": [
        {
          "path": "src/ui/PersonalLibraryEditor.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/FoodDetailsContent.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "claimIds": [
        "CL-04:ios"
      ],
      "assetIds": [
        "CAP-10"
      ],
      "proofOwner": "Native QA",
      "aliases": [
        "100 g",
        "estimate",
        "nutrition source"
      ],
      "headings": [
        "Follow these steps",
        "What to expect",
        "If something goes wrong"
      ],
      "expectedResult": "The personal ingredient editor stores its nutrient values per 100 g and the dish editor derives totals from the ingredient amounts. This is a model, not a laboratory measurement.",
      "recovery": "Check whether source values describe the same food and preparation. For uncertain nutrition information, use the most appropriate source and retain missing fields as unknown."
    },
    {
      "slug": "unknown-vs-zero",
      "title": "What is the difference between unknown and zero?",
      "description": "Interpret missing nutrient values and partial totals without treating absence as zero.",
      "category": "nutrition",
      "status": "ready",
      "platform": "iOS source preview",
      "version": "0.1.0",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceRefs": [
        {
          "path": "app/(main)/today.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "app/(main)/insights.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/MetricTile.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/FoodDetailsContent.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "claimIds": [
        "CL-03:ios"
      ],
      "assetIds": [
        "CAP-07"
      ],
      "proofOwner": "Native QA",
      "aliases": [
        "missing nutrient",
        "null",
        "zero",
        "reported data"
      ],
      "headings": [
        "Follow these steps",
        "What to expect",
        "If something goes wrong"
      ],
      "expectedResult": "The source distinguishes null nutrient values, known observations and partial data. A partial total is not proof of complete intake.",
      "recovery": "Review source information for the food or recipe. If a value is unavailable, do not invent one."
    },
    {
      "slug": "edit-or-remove-food",
      "title": "Edit or remove a logged food",
      "description": "Correct an existing diary entry or remove it from the selected day.",
      "category": "logging",
      "status": "ready",
      "platform": "Source preview",
      "version": "0.1.0",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceRefs": [
        {
          "path": "src/ui/MealSection.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "app/(main)/today.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        },
        {
          "path": "src/ui/FoodDetailsContent.tsx",
          "revision": "350765179cdf547f05278cd12f818d02dd2646c0"
        }
      ],
      "claimIds": [
        "CL-01:ios"
      ],
      "assetIds": [],
      "proofOwner": "Native QA",
      "aliases": [],
      "headings": [
        "Follow these steps",
        "What to expect",
        "If something goes wrong"
      ],
      "expectedResult": "The app updates the selected entry or removes it from the selected day after confirmation and a successful save.",
      "recovery": "If a save fails, keep the entry available and retry when storage is ready. Check the day before submitting another change."
    },
    {
      "slug": "privacy-and-data",
      "title": "Privacy and your data",
      "description": "Find the current privacy policy, existing account-deletion information and support contact.",
      "category": "account-privacy",
      "status": "ready",
      "platform": "Source preview",
      "version": "0.1.0",
      "sourceRevision": "350765179cdf547f05278cd12f818d02dd2646c0",
      "sourceRefs": [
        {
          "path": "src/features/public/modern/privacy.json",
          "revision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd"
        },
        {
          "path": "src/features/public/infoPages.js",
          "revision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd"
        }
      ],
      "claimIds": [],
      "assetIds": [],
      "proofOwner": "Native QA",
      "aliases": [],
      "headings": [
        "Follow these steps",
        "What to expect",
        "If something goes wrong"
      ],
      "expectedResult": "You reach the existing service information without entering personal or health data on the Lab website.",
      "recovery": "This website has no sign-in, data export or deletion action. Do not provide sensitive data here; use the existing contact destination when appropriate."
    },
    {
      "slug": "offline-and-recovery",
      "status": "planned"
    },
    {
      "slug": "auto-log-setup",
      "status": "planned"
    },
    {
      "slug": "auto-log-pause-stop",
      "status": "planned"
    },
    {
      "slug": "apple-health-setup",
      "status": "planned"
    },
    {
      "slug": "apple-health-troubleshooting",
      "status": "planned"
    },
    {
      "slug": "health-connect-setup",
      "status": "planned"
    },
    {
      "slug": "health-connect-troubleshooting",
      "status": "planned"
    },
    {
      "slug": "billing",
      "status": "planned"
    },
    {
      "slug": "voice-logging",
      "status": "planned"
    },
    {
      "slug": "barcode-logging",
      "status": "planned"
    },
    {
      "slug": "photo-logging",
      "status": "planned"
    }
  ],
  "externalRoutes": [
    {
      "path": "/login",
      "disposition": "Production resolver; never emitted by Lab"
    }
  ],
  "redirects": [],
  "release": {
    "publicApproved": false,
    "origin": null
  },
  "homeSelections": {
    "articleSlugs": [
      "how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
      "meal-prep-for-macro-tracking-the-approach-that-actually-saves-time",
      "a-30-day-macro-review-what-to-look-at-before-changing-your-plan"
    ],
    "guideSlugs": [
      "getting-started",
      "portions-and-serving",
      "unknown-vs-zero"
    ]
  },
  "categoryLabels": {
    "getting-started": "Getting Started",
    "logging": "Logging",
    "library": "Library",
    "nutrition": "Nutrition",
    "auto-log": "Auto-Log",
    "integrations": "Integrations",
    "account-privacy": "Account & Privacy"
  },
  "allowedExternalLinks": [
    "https://fitmacros.app/contact"
  ],
  "featuredArticle": "how-to-calculate-your-tdee-and-why-most-calculators-get-it-wrong",
  "editorialProvenance": {
    "sourceRevision": "5cc169604d0d7d0e80ff08f34c28f901d74280fd",
    "sourceFiles": {
      "articles/articleRegistry.js": "40a6b30f872f80de796f4ce2c40a2c1f9a3ea124",
      "articles/waveAArticles.js": "4eac9e1cd63e67775640741a34adaa90f637b4d3",
      "articles/waveBArticles.js": "a5f37b4c6fbe980d7c3d79c7483c26d333c2c6c4",
      "articles/sourceReferenceRegistry.js": "cda5315115657c574bdaff1de5ee70e445b9bc6c",
      "articles/articlePillars.js": "12d20760fab885f7e7c2f17d47382e52885817f8",
      "articles/articleMethodology.js": "ca3881abc81e804f8df5eddcf58bc000d2921003",
      "contentTrust.js": "9e787e74dacd634361725bf4f02f7c6004678f16",
      "modern/privacy.json": "9c288e03a00ff58ddab504e7469d104d68247f9e",
      "modern/terms.json": "389fc7fbf8eab9480a00c30739c27e2d0b87dcdb",
      "methodologyContent.js": "267fa0eb8d20a8360a1edf3efc4d34d38e7fac24",
      "infoPages.js": "9414ebc2d43bc8af8eebca51336fc972e57b835e"
    },
    "articleCount": 16,
    "publisher": "fitmacros",
    "legalStatus": "existing web-service source retained; final approval outstanding"
  }
};

// Corrective visual direction: original photographic marketing asset, not product evidence.
content.assets.push({"id":"ART-HOME-FOOD","kind":"marketing","section":"Home hero food photography","rights":"Original AI-generated marketing photography, December 9 2026; no competitor imagery","alt":"Grilled salmon, grains, avocado and vegetables on a deep blue table","file":"assets/product/home-food.webp","width":760,"height":760,"decodeEvidence":{"sha256":"9cfa5641d157f9c6145bdae415f2c6c57559ae186c643d50a3fb911d0ac0a9b5","width":760,"height":760,"decoder":"ffmpeg version 7.1.5-0+deb13u1 Copyright (c) 2000-2026 the FFmpeg developers"},"variants":[{"file":"assets/product/home-food-380.webp","width":380,"height":380,"decodeEvidence":{"sha256":"d86b717f2689691d9a3a20cc13f204d4eaeb55fad24984d53d25fa2c6ee6b466","width":380,"height":380,"decoder":"ffmpeg version 7.1.5-0+deb13u1 Copyright (c) 2000-2026 the FFmpeg developers"}}]});
content.assetSlots.push({id:"ART-HOME-FOOD",kind:"marketing",section:"Home hero photography",status:"ready"});
