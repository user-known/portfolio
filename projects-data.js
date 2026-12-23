/* Portfolio data. Edit with admin.html, or by hand.
   Keep the two assignments below; the site reads them on every page.
   Generated 2026-12-04. */
window.PORTFOLIO_CATEGORIES = [
  {
    "id": "product",
    "label": "Product design"
  },
  {
    "id": "brand",
    "label": "Brand identity"
  },
  {
    "id": "web",
    "label": "Web"
  },
  {
    "id": "campaign",
    "label": "Campaign"
  },
  {
    "id": "logo-design",
    "label": "Logo design"
  }
];
window.PORTFOLIO_PROJECTS = [
  {
    "id": "osvela",
    "client": "Osvela",
    "title": "Booking a doctor, even when something goes wrong",
    "industry": "Healthcare",
    "year": "2026",
    "summary": "A concept for a doctor booking app. It covers six main screens, six things that can go wrong, and a mirrored Arabic layout.",
    "tags": [
      "UX/UI design",
      "Mobile app",
      "Design system"
    ],
    "cats": [
      "product"
    ],
    "colors": {
      "a": "#1A6B5C",
      "b": "#1F2937",
      "base": "#E8F1EF"
    },
    "image": "images/osvela-preview-image.png",
    "featured": false,
    "case": {
      "enabled": true,
      "role": "Product designer",
      "sub": "A concept app for finding, booking and paying for a doctor's visit, designed for people in India and the UAE.",
      "badge": "",
      "liveLabel": "",
      "liveUrl": "",
      "quote": {
        "text": "",
        "by": ""
      },
      "gallery": [
        {
          "label": "Screens",
          "caption": "Home, search results and a doctor's profile. All names, prices and reviews are sample data.",
          "image": "images/osvela-case-screens.png",
          "a": "#E8F1EF",
          "b": "#CFE0DC"
        },
        {
          "label": "Logo",
          "caption": "The Osvela logo, its colour versions and the app icon.",
          "image": "images/osvela-case-logo.png",
          "a": "#E8F1EF",
          "b": "#CFE0DC"
        }
      ],
      "summary": [
        {
          "label": "Problem",
          "text": "Booking a doctor asks people to trust a stranger, share health details and pay, often while they are worried. A failed booking can delay care."
        },
        {
          "label": "My role",
          "text": "Product designer, on a design exercise for a healthcare company. I made the wireframes, style guide and design direction, and used Claude to develop the logo, high-fidelity screens, error states and copy from them."
        },
        {
          "label": "Key decision",
          "text": "Design the six failures as carefully as the six main screens."
        },
        {
          "label": "Status",
          "text": "Concept project that began as a design exercise. It has not been built, released or tested with users."
        }
      ],
      "brief": {
        "lead": "How do you make booking a doctor feel safe, even when it doesn't go to plan?",
        "text": "The flow runs from opening the app to a confirmed appointment. It had to feel natural the first time and quick after that.\n\nIt had to:\n1. Help people who know their symptom, but not which doctor they need.\n2. Show why a doctor can be trusted.\n3. Make the full price clear before payment.\n4. Offer a way forward whenever something fails."
      },
      "process": {
        "blocks": [
          {
            "heading": "01. Finding the worry at each stage",
            "text": "I mapped five stages, from noticing a problem to waiting for the visit. Each has a different worry, so each screen has a different job.\n\nThis map is based on my own assumptions, not interviews.",
            "image": "images/osvela-case-journey.png",
            "caption": "An assumption map: what someone may be thinking, and how the design responds."
          },
          {
            "heading": "02. Giving every failure a way back",
            "text": "The main path has six steps. Below it are the points where it can break: no results, a slot taken by someone else, a failed payment, a cancelled visit, a timeout or a lost connection.\n\nEach one leads back to a useful step, so nobody has to start again.",
            "image": "images/osvela-case-flow.png",
            "caption": "The main path, what can go wrong, and where each problem leads."
          },
          {
            "heading": "03. From wireframe to useful cards",
            "text": "My wireframe set the structure: search, filter chips and a list of cards. The cards only had a name and a clinic, which isn't enough to choose a doctor.\n\nThe final card adds speciality, experience, rating, languages, price, distance and the next free time, always in the same order.",
            "image": "images/osvela-case-wireframe.png",
            "caption": "The same structure, before and after adding the facts people need."
          },
          {
            "heading": "04. Showing trust before asking for a decision",
            "text": "The home screen puts the next visit first, then offers a clinic or video visit. Search accepts a symptom such as \"knee pain\", not only a speciality.\n\nOn the profile, the licence check sits above the description, because it matters more than how a doctor describes themselves.",
            "image": "images/osvela-case-screens.png",
            "caption": "Home, search results and profile."
          },
          {
            "heading": "05. Removing surprises from payment",
            "text": "Booked times stay visible but clearly closed, so people can see how busy a day is. The time zone sits beside the times.\n\nThe payment screen shows every fee, how long the slot is held and the last moment to cancel for free. The confirmation then explains what to bring.",
            "image": "images/osvela-case-booking.png",
            "caption": "Choosing a time, paying and confirming."
          },
          {
            "heading": "06. Explaining problems calmly",
            "text": "Each message says what happened, what it means for the booking and what to do next. None of them blame the person.\n\nWhen no doctor matches, the screen suggests the smallest change that brings results. When a payment fails, the slot is still held.",
            "image": "images/osvela-case-errors.png",
            "caption": "No results, a slot just taken and a failed payment."
          },
          {
            "heading": "07. Protecting the booking and the money",
            "text": "If the connection drops during payment, the app can't know straight away whether it worked. So it says that, and checks before anyone pays again.\n\nIf a doctor cancels, the choices are a new time, another doctor or a full refund.",
            "image": "images/osvela-case-recovery.png",
            "caption": "A lost connection, a cancelled visit and a session timeout."
          },
          {
            "heading": "08. Preparing for other languages",
            "text": "In Arabic the whole layout mirrors, including the calendar and back arrow, while the times still read left to right. Time zone and currency change too.\n\nI also made the English text about 30% longer on every screen. Nothing was cut off sideways, and longer screens scroll.",
            "image": "images/osvela-case-arabic.png",
            "caption": "The same screen in English and Arabic."
          },
          {
            "heading": "09. Fixing contrast in my own style guide",
            "text": "Three of my original colours fell short of the 4.5:1 minimum for text. The placeholder grey measured 2.2:1, the secondary grey 4:1 and the error red 4.1:1.\n\nOne darker grey now replaces both greys, and the red is darker too. Both measure 5.4:1. Buttons, chips and time slots are at least 44px tall.",
            "image": "images/osvela-case-design-system.png",
            "caption": "Colours with measured contrast, type, icons and component states."
          }
        ]
      },
      "challenge": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "stats": [],
      "questions": [],
      "insights": [],
      "identity": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "identityExtras": [],
      "website": {
        "intro": ""
      },
      "slides": [
        {
          "heading": "A mark for the name",
          "text": "The mark is an O with one place held open. The gold dot is the appointment saved for you.\n\nIt uses the app's own green and gold, and stays clear at app icon size. There is a white version for dark backgrounds and a single-colour version.",
          "image": "images/osvela-case-logo.png",
          "caption": "The logo, its colour versions and the app icon."
        }
      ],
      "campaign": {
        "intro": "",
        "caption": ""
      },
      "posts": [],
      "outcomes": [
        {
          "title": "Six main screens",
          "text": "From the home screen to a confirmed appointment."
        },
        {
          "title": "Six recovery screens",
          "text": "Every failure has at least one clear next step."
        },
        {
          "title": "Ready for two directions",
          "text": "One layout that works left to right and right to left."
        }
      ],
      "closing": {
        "text": "This project taught me that the screens nobody wants to see deserve the most care. A failed payment is a small error in most apps, but here it can mean missing a doctor.\n\nNext, I would test the booking flow with five people, starting with the payment failure and lost connection screens.",
        "ctaLabel": "",
        "ctaUrl": ""
      }
    }
  },
  {
    "id": "ottam-app",
    "client": "Ottam app",
    "title": "One app for a runner's plan, coach and squad",
    "industry": "Sports & Fitness",
    "year": "2026",
    "summary": "A clickable prototype for Ottam's training app. It takes a runner from today's session to a recorded run, and keeps their coach and squad close.",
    "tags": [
      "UX/UI design",
      "Mobile app",
      "Prototype"
    ],
    "cats": [
      "product"
    ],
    "colors": {
      "a": "#D9F24F",
      "b": "#1E1E1E",
      "base": "#1E1A14"
    },
    "image": "images/ottam-app-preview-image.png",
    "featured": true,
    "case": {
      "enabled": true,
      "role": "Product designer",
      "sub": "Ottam is a running club with coached programmes. I designed a mobile app to support its members between sessions, as a 17-screen clickable prototype.",
      "badge": "",
      "liveLabel": "",
      "liveUrl": "",
      "quote": {
        "text": "",
        "by": ""
      },
      "gallery": [
        {
          "label": "",
          "caption": "What the app is for, told through one morning run. All names, figures and routes are sample data. The voiceover is AI-generated.",
          "image": "images/ottam-app-product-video-1920x1080.mp4",
          "a": "#EFE3C8",
          "b": "#D9BE8A"
        }
      ],
      "summary": [
        {
          "label": "Problem",
          "text": "Members need to know what to run, how to run it and how they are improving, on the days when their coach isn't there."
        },
        {
          "label": "My role",
          "text": "Product designer: app structure, user flows and interface design. I designed the screens in Figma and used Claude to turn them into a clickable prototype."
        },
        {
          "label": "Key decision",
          "text": "Open on today's session, and make recording it the centre of the app."
        },
        {
          "label": "Status",
          "text": "Clickable prototype. It has not been built or released yet."
        }
      ],
      "brief": {
        "lead": "How does a coached runner stay on track when training alone?",
        "text": "Ottam's programmes run for weeks, and much of that training happens away from the group. The app needed to bring the plan, the run and the coach into one place.\n\nIt had to:\n1. Show today's training straight away.\n2. Guide a runner during the session, not only record it.\n3. Make progress easy to understand.\n4. Keep the coach and the squad within reach."
      },
      "process": {
        "blocks": [
          {
            "heading": "01. Organising the app around a training week",
            "text": "The app has five main tabs. Today and Plan cover what to do, Record sits in the middle for the run itself, and Progress and Squad cover what happens afterwards.\n\nFrom the home screen, a planned run is three taps away: view the session, choose to record it, then start.",
            "image": "images/ottam-app-case-structure.png",
            "caption": "The main screens, grouped under five tabs."
          },
          {
            "heading": "02. Making the first minute short",
            "text": "A new member picks a goal, enters the phone number the academy already has, and confirms a code. There is no password to create.\n\nGoals are written the way runners talk about them, such as \"First 5K\" and \"Run faster\".",
            "image": "images/ottam-app-case-onboarding.png",
            "caption": "From choosing a goal to signing in."
          },
          {
            "heading": "03. Answering one question first",
            "text": "The home screen answers \"What am I doing today?\". One dark card holds the session, its key numbers and one main button. The week, the coach's note and the next run sit below it.\n\nThe session screen then breaks the run into blocks, with a pace and a length for each.",
            "image": "images/ottam-app-case-daily.png",
            "caption": "Today, the session and the weekly plan."
          },
          {
            "heading": "04. Designing for someone who is moving",
            "text": "A runner glances at a phone for a second or two. The live screen turns dark, makes the time the largest item, and shows one instruction at a time.\n\nThe planned session is already selected before the run, so there is nothing to set up.",
            "image": "images/ottam-app-case-record.jpg",
            "caption": "Before, during and after a run."
          },
          {
            "heading": "05. Showing progress simply",
            "text": "Progress opens with the trend, then weekly distance and personal bests. Each run keeps its own page with the route, effort and elevation for anyone who wants more detail.",
            "image": "images/ottam-app-case-progress.jpg",
            "caption": "From the overall trend to a single run."
          },
          {
            "heading": "06. Keeping the coach and squad close",
            "text": "The next group run comes first, with a clear way to say you are going. In the coach chat, quick replies such as \"Running late\" save typing before a session.",
            "image": "images/ottam-app-case-squad.png",
            "caption": "The squad page and coach chat."
          },
          {
            "heading": "07. Keeping every screen consistent",
            "text": "A style guide and component library keep the app consistent. Each colour and text style has a job. Lime marks the main action and the current tab, and large, light numbers are saved for training data.\n\nButtons, goal options, plan rows and navigation are reusable components with their states built in. Text contrast is part of the guide too: charcoal on lime measures 13.3:1, and the muted grey on the app background measures 6:1.",
            "image": "images/ottam-app-case-design-system.png",
            "caption": "Colours, type styles and shared components from the app's style guide."
          },
          {
            "heading": "08. Preventing a run from ending by mistake",
            "text": "Reviewing the prototype, I found a risk on the live screen. Finish was the brightest button and sat right beside Pause, so a tired tap could end a run early.\n\nIn my proposed version, Pause is the only button while running. Finish appears once the run is paused.",
            "image": "images/ottam-app-case-finish-before-after.jpg",
            "caption": "The prototype, and a proposed version that has not been tested yet."
          }
        ]
      },
      "challenge": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "stats": [],
      "questions": [],
      "insights": [],
      "identity": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "identityExtras": [],
      "website": {
        "intro": ""
      },
      "slides": [],
      "campaign": {
        "intro": "",
        "caption": ""
      },
      "posts": [],
      "outcomes": [
        {
          "title": "A complete path",
          "text": "17 connected screens, from first sign-in to a saved run."
        },
        {
          "title": "Three taps to a planned run",
          "text": "From the home screen to recording, with the session already set up."
        },
        {
          "title": "One brand, two products",
          "text": "The app uses the same colours, type and logo as Ottam's website."
        }
      ],
      "closing": {
        "text": "This project taught me to design for the moment of use. A screen that looks balanced on a desk can be risky for someone who is running.\n\nNext, I would test the live screen outdoors, and make the pace chart clearer by labelling which direction means faster.",
        "ctaLabel": "View in Figma",
        "ctaUrl": "https://www.figma.com/design/sHtvgQLji16oAII9rsgbvm/Ottam-app-screens?node-id=0-1"
      }
    }
  },
  {
    "id": "ninety",
    "client": "Ninety",
    "title": "Turning a 7-page fitness plan into a glance at my Home Screen",
    "industry": "Health & Fitness",
    "year": "2026",
    "summary": "A 90-day fitness plan was easy to forget inside a PDF. I named, branded, designed and built iPhone widgets that show what matters today and log it in one or two taps.",
    "tags": [
      "Product design",
      "Brand identity",
      "iOS widgets"
    ],
    "cats": [
      "product",
      "brand",
      "logo-design"
    ],
    "colors": {
      "a": "#D3242C",
      "b": "#1E2020",
      "base": "#1E1A14"
    },
    "image": "images/ninety-preview-image.png",
    "featured": true,
    "case": {
      "enabled": true,
      "role": "Brand, product design & build",
      "sub": "Ninety is a personal project: a set of iPhone widgets that keep a 90-day fitness plan in view and make it quick to follow.",
      "badge": "",
      "liveLabel": "",
      "liveUrl": "",
      "quote": {
        "text": "",
        "by": ""
      },
      "gallery": [
        {
          "label": "",
          "caption": "The Ninety design, shown as a mockup with sample data. The widget runs on my own iPhone.",
          "image": "images/ninety-case-cover.jpg",
          "a": "#EFE3C8",
          "b": "#D9BE8A"
        }
      ],
      "summary": [
        {
          "label": "Problem",
          "text": "The plan sat in a 7-page PDF, out of sight at the moments when I had to decide what to eat or train."
        },
        {
          "label": "My role",
          "text": "Everything: naming, brand, interaction design, visual design, build and testing on my own phone. The first working version took one day, with Claude Code as an AI pair programmer. The brand came after."
        },
        {
          "label": "Key decision",
          "text": "Split the job between two widgets: one shows progress, the other handles logging."
        },
        {
          "label": "Result",
          "text": "Logging a glass of water went from four steps to one tap."
        }
      ],
      "brief": {
        "lead": "How do you follow a plan you never remember to open?",
        "text": "I had a solid 90-day plan covering training, meals, protein, steps and weekly reviews. It sat in my Downloads folder. A plan only helps if you remember it when you make a decision.\n\nThe goal was to put it where I already look, so following it takes less effort than ignoring it.\n\nIt had to:\n1. Show what matters today at a glance.\n2. Make logging quick, without opening an app.\n3. Apply the plan's own rules for me.\n4. Work on my iPhone the same day, using free tools."
      },
      "process": {
        "blocks": [
          {
            "heading": "01. Sorting the plan by when I need it",
            "text": "The plan covers training, meals, steps, habits and review rules. A medium widget is only 361 by 170 points.\n\nI sorted every section by how often it affects a decision. Only the session, protein, water, steps, the next meal and habits matter during the day. Everything else can sit one tap away.",
            "image": "images/ninety-case-plan.png",
            "caption": "How often each part is needed decided where it lives."
          },
          {
            "heading": "02. Matching each shape to a question",
            "text": "Today's session is the headline, because it decides the rest of the day. Protein, water and steps are bars, because I want to see how far along I am. Habits are marks, because they are either done or not.",
            "image": "images/ninety-case-hierarchy.png",
            "caption": "The medium widget, and the reason behind each part."
          },
          {
            "heading": "03. One plan, six sizes",
            "text": "Smaller sizes drop detail and keep the order of importance. The small widget keeps the session, protein, steps and habits. The large one adds the full workout with the last weight used for each exercise.",
            "image": "images/ninety-case-sizes.jpg",
            "caption": "Three Home Screen sizes, and the Lock Screen widgets."
          },
          {
            "heading": "04. Finding the problem on my phone",
            "text": "I tested every size and logging flow on a Mac first. Using the widget on my own phone showed what those tests could not: every tap opened an app. Logging one glass of water took four steps.\n\nScriptable widgets can't take taps in place, so I split the job in two. One widget shows progress. A Shortcuts widget beside it handles the logging.",
            "image": "images/ninety-case-tap-before-after.png",
            "caption": "Logging a glass of water, before and after the change."
          },
          {
            "heading": "05. Logging without leaving the Home Screen",
            "text": "Water now takes one tap. Protein takes two: tap the button, then pick a food from the plan's own list. A banner confirms the new total.",
            "image": "images/ninety-case-logging.jpg",
            "caption": "Logging protein in two taps."
          },
          {
            "heading": "06. Fixing text that broke on the way",
            "text": "Pasting the script from my Mac to my phone turned every checkbox into garbled characters. I replaced each emoji and symbol in the script with a plain-text code, so copying can no longer break it.",
            "image": "images/ninety-case-text-fix.png",
            "caption": "The same habit, before and after the fix."
          },
          {
            "heading": "07. Letting the plan's rules run themselves",
            "text": "Some rules change over time, so a fixed number would mislead. The step goal rises from 5,000 to 8,000 over four weeks. Protein, water and steps tick themselves off once they reach the target.\n\nWeight is shown as a 7-day average, and the weekly review turns the plan's rules into advice.",
            "image": "images/ninety-case-screens.jpg",
            "caption": "The daily checklist, workout log and weekly review."
          },
          {
            "heading": "08. Naming it, and a 9 that fills up",
            "text": "I named it Ninety, for the length of the plan. The mark is a 9 made from a progress ring and one straight leg.\n\nThe ring fills as the days pass, so the logo also shows how far through the plan I am.",
            "image": "images/ninety-case-mark.png",
            "caption": "How the mark is built, and how it changes from day 1 to day 90."
          },
          {
            "heading": "09. Borrowing colours from the gym floor",
            "text": "The four main colours follow standard competition weight plates. Each one means the same thing everywhere: red for the brand and day progress, blue for water, yellow for protein and green for steps.\n\nArchivo Expanded gives the brand a wide, heavy voice, like gym signage. Inside the widgets I used SF Pro, so they feel at home on an iPhone.",
            "image": "images/ninety-case-colour.png",
            "caption": "Plate colours, and what each one stands for."
          },
          {
            "heading": "10. Running it on my own phone",
            "text": "The first working version came before the brand. Once Ninety had its mark and colours, I rebuilt the widget to match, and kept the logging and saved data the same.\n\nThis is my Home Screen on day 17. It was a cardio day, so the session is one instruction, and the step goal had already risen to 7,000.",
            "image": "images/ninety-case-on-phone.jpg",
            "caption": "A real screenshot from my iPhone, cropped to the widget."
          }
        ]
      },
      "challenge": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "stats": [],
      "questions": [],
      "insights": [],
      "identity": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "identityExtras": [],
      "website": {
        "intro": ""
      },
      "slides": [
        {
          "image": "images/ninety-case-logo-system.png",
          "caption": "The logo system: lockups, app icons, the live progress mark and a heavier version for small sizes."
        }
      ],
      "campaign": {
        "intro": "",
        "caption": ""
      },
      "posts": [],
      "outcomes": [
        {
          "title": "Four steps to one",
          "text": "Logging water no longer opens an app or needs a menu."
        },
        {
          "title": "Six sizes, one hierarchy",
          "text": "Home Screen and Lock Screen widgets that share the same order, colours and marks."
        },
        {
          "title": "Rules that apply themselves",
          "text": "The step goal, habit ticks and weekly advice update without me having to remember them."
        }
      ],
      "closing": {
        "text": "This project taught me to test on the real device early. Both of the important problems only appeared on my phone.\n\nI designed it for one person, so the next step is to try it with others who follow a plan, and see whether the same information matters to them.",
        "ctaLabel": "",
        "ctaUrl": ""
      }
    }
  },
  {
    "id": "ss-handmade",
    "client": "SS Handmade",
    "title": "Helping strangers trust and order from a new handmade studio",
    "industry": "Fashion accessories",
    "year": "2026",
    "summary": "A first website for a studio selling handmade bags by word of mouth. With few reviews to show, I designed for trust and replaced the cart with a WhatsApp conversation.",
    "tags": [
      "UX/UI design",
      "Web development",
      "Brand identity"
    ],
    "cats": [
      "brand",
      "web",
      "logo-design"
    ],
    "colors": {
      "a": "#00ff91",
      "b": "#003975",
      "base": "#1E1A14"
    },
    "image": "images/ss-preview-image.png",
    "featured": true,
    "case": {
      "enabled": true,
      "role": "Designer & Developer (solo)",
      "sub": "SS Handmade sold its bags to friends and through word of mouth. I designed and built its first website for people who have never met the maker.",
      "badge": "",
      "liveLabel": "",
      "liveUrl": "",
      "quote": {
        "text": "",
        "by": ""
      },
      "gallery": [
        {
          "label": "",
          "caption": "The website and identity so far.",
          "image": "images/ss-handmade-match-cut-1920x1080.mp4",
          "a": "#EFE3C8",
          "b": "#D9BE8A"
        }
      ],
      "summary": [
        {
          "label": "Problem",
          "text": "Word of mouth runs on personal trust. Online, visitors have never met the maker, and the studio had very few reviews to show them."
        },
        {
          "label": "My role",
          "text": "Solo designer and developer: direction, logo, five pages, desktop and mobile layouts, and the React build, in three weeks."
        },
        {
          "label": "Key decision",
          "text": "Order through a WhatsApp conversation instead of a cart, because every bag is made to order."
        },
        {
          "label": "What I made",
          "text": "A product-first site that shows how each bag is made, packed and ordered, in place of reviews."
        },
        {
          "label": "Status",
          "text": "In progress. The site is designed and built. Final product photos, prices and the WhatsApp number are still to be added, and the order screen has not been tested yet."
        }
      ],
      "brief": {
        "lead": "How do you earn a stranger's trust when you have almost no reviews?",
        "text": "The studio's early sales worked because buyers knew the maker. A website would put the bags in front of people who don't.\n\nThere was no defined brief, so I set the direction and requirements myself. The owner asked for one thing up front: the site should be product first.\n\nThat gave the site three jobs:\n1. Make a brand-new studio look credible.\n2. Show the bags clearly.\n3. Make it obvious how to order."
      },
      "process": {
        "blocks": [
          {
            "heading": "01. What I had to work with",
            "text": "Three things shaped the design:\n\nThe owner's sales. Knowing which bag sold best decided what leads the home page.\n\nThe business model. Every bag is made to order, so colour and delivery date have to be agreed each time.\n\nA product-led reference site. I studied how it used one large product in the hero, and adapted that pattern to SS Handmade's own brand."
          },
          {
            "heading": "02. Choosing a conversation over a cart",
            "text": "A cart and checkout would have hidden the step that matters most: agreeing the colour and delivery date. I recommended ordering through WhatsApp and Instagram instead.\n\nEach \"Order now\" button is designed to open WhatsApp with a message already written for that bag, such as \"I'd like to order the Everyday Tote in Sand.\" The customer doesn't have to work out what to say.\n\nThe trade-off is that nobody can buy instantly. For made-to-order bags, I judged a clear agreement to be worth more than a faster checkout.",
            "image": "images/ss-case-flow.png",
            "caption": "The two ordering flows compared. The conversation comes before any commitment, not after it."
          },
          {
            "heading": "03. Comparing two home pages",
            "text": "A catalogue-first page shows the full range, but it asks strangers to compare bags before they have a reason to trust the studio.\n\nI chose the single-bag page because the owner wanted a product-first site and already had a clear best seller, so a new visitor gets one bag to look at and one action to take.",
            "image": "images/ss-case-wireframes.png",
            "caption": "Wireframes drawn after the build to show the two directions."
          },
          {
            "heading": "04. Leading with one bag",
            "text": "The hero shows a single product with one action. It leads with the studio's best seller, so the first thing visitors see is the bag people already buy.",
            "image": "images/ss-case-hero.jpg",
            "caption": "One product, one action. Ordering is available without scrolling."
          },
          {
            "heading": "05. Building trust without reviews",
            "text": "Social proof couldn't carry the trust, so I showed the process instead. Rather than asking visitors to trust the studio, these sections show what happens after they order:\n\nPacked by hand: how each bag is wrapped, boxed and tracked on WhatsApp.\n\nSlow & sturdy: cut by hand, small batches, colour on request.\n\nQuestions, answered: how ordering works, including that price and delivery date are confirmed before work starts.",
            "image": "images/ss-case-trust.png",
            "caption": "Packing and ordering are explained where reviews would normally sit."
          },
          {
            "heading": "06. Helping people find a bag",
            "text": "The categories follow the owner's range: Totes, Slings, Clutches and Mini bags. On the home page, each one is introduced by how it's used, such as Everyday Totes or Hands-free Slings, so visitors can choose by occasion.",
            "image": "images/ss-case-categories.jpg",
            "caption": "Categories are introduced by occasion, not only by bag type."
          },
          {
            "heading": "07. Designing for mobile",
            "text": "The layout stacks into a single column on small screens. On the home page, the order button stays in the first view.",
            "image": "images/ss-case-mobile.jpg",
            "caption": "Hero, packing and category sections on mobile."
          },
          {
            "heading": "08. Improving the order screen",
            "text": "Reviewing the live product page on a phone, I found that the WhatsApp button sat below the first screen, and the thumbnails showed other bags.\n\nMy proposed version keeps the order button in view, removes the unrelated thumbnails, and explains that price and delivery date are agreed before work starts.",
            "image": "images/ss-case-order-before-after.jpg",
            "caption": "The live product page, and a proposed version that has not been tested yet."
          }
        ]
      },
      "challenge": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "stats": [],
      "questions": [],
      "insights": [],
      "identity": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "identityExtras": [],
      "website": {
        "intro": ""
      },
      "slides": [
        {
          "image": "images/ss_page-0001.jpg",
          "caption": ""
        },
        {
          "image": "images/ss_page-0002.jpg",
          "caption": ""
        },
        {
          "image": "images/ss_page-0003.jpg",
          "caption": ""
        },
        {
          "image": "images/ss_page-0004.jpg",
          "caption": ""
        }
      ],
      "campaign": {
        "intro": "",
        "caption": ""
      },
      "posts": [],
      "outcomes": [
        {
          "title": "Ordering that fits the business",
          "text": "A conversation-based flow with a message written for each bag, designed for made-to-order products."
        },
        {
          "title": "Trust without reviews",
          "text": "Process, packing and FAQ sections that answer a first-time buyer's doubts."
        },
        {
          "title": "A handmade identity",
          "text": "Hand-drawn, stitched-line lettering, chosen from around 10 logo concepts, that connects the brand to the craft."
        }
      ],
      "closing": {
        "text": "This project taught me to design around the trust a business already has and fill the gaps it doesn't. When reviews weren't available, showing the process became the most honest way to build confidence.\n\nNext, I would measure how many visitors tap \"Order now\", and how many of those conversations become confirmed orders.",
        "ctaLabel": "Visit Site",
        "ctaUrl": ""
      }
    }
  },
  {
    "id": "ottam",
    "client": "Ottam",
    "title": "Helping new and experienced runners find their place in one club",
    "industry": "Sports & Fitness",
    "year": "2026",
    "summary": "A new running club needed an identity and a website that welcomed beginners and still felt credible to serious athletes.",
    "tags": [
      "UX/UI design",
      "Brand identity",
      "Web design"
    ],
    "cats": [
      "logo-design",
      "web",
      "brand"
    ],
    "colors": {
      "a": "#E9C46A",
      "b": "#8A4B25",
      "base": "#1E1A14"
    },
    "image": "images/ottam-preview-image.png",
    "featured": true,
    "case": {
      "enabled": true,
      "role": "Designer & Developer (solo)",
      "sub": "Ottam is a new running club for people at every stage, from a first 5K to a marathon. I designed its identity, then designed and built its website.",
      "badge": "",
      "liveLabel": "",
      "liveUrl": "https://user-known.github.io/ottam/",
      "quote": {
        "text": "",
        "by": ""
      },
      "gallery": [
        {
          "label": "",
          "caption": "The Ottam identity in motion.",
          "image": "images/ottam-match-cut-1920x1080.mp4",
          "a": "#EFE3C8",
          "b": "#D9BE8A"
        }
      ],
      "summary": [
        {
          "label": "Problem",
          "text": "One website had to welcome beginners, stay credible to experienced runners, and explain programmes clearly."
        },
        {
          "label": "My role",
          "text": "Solo designer and developer: identity, site structure, wireframes, interface design and prototypes. I built the site with the help of AI tools. The whole project took three weeks."
        },
        {
          "label": "Key decision",
          "text": "Lead with programmes, so new runners choose a level before they see a timetable."
        },
        {
          "label": "What I made",
          "text": "A logo and brand guide, and a responsive website covering programmes, membership, the app and a gallery."
        },
        {
          "label": "Status",
          "text": "The website is live with temporary content. The final text, prices and figures are under review."
        }
      ],
      "brief": {
        "lead": "How do you welcome a first-time runner without losing the serious ones?",
        "text": "Ottam was a completely new club, so nobody knew the name yet. It needed a recognisable identity, and a website to introduce the club and explain its training.\n\nThe club wanted to come across as professional, athletic, open and community-led.\n\nThe tension was in the tone. An overly expressive site would make practical information harder to scan. An overly neutral one would lose the energy of the brand."
      },
      "process": {
        "blocks": [
          {
            "heading": "01. Turning the name into a mark",
            "text": "Ottam means running, movement and momentum. I explored different logo styles, typography and colours before finding the idea in the name itself: the letter 'a' became a runner in motion.\n\nThat idea grew into a full identity designed to feel kinetic, welcoming, direct and playful.",
            "image": "images/ottam-brand-guidelines-2.png",
            "caption": "The Tamil word behind the name."
          },
          {
            "heading": "02. Planning the structure",
            "text": "I organised the site around the questions a new member would ask: what can I join, what does it cost, how will I train, and who will I run with?\n\nEvery page leads to the same short form, so there is one clear way to join.",
            "image": "images/ottam-case-structure.png",
            "caption": "The current site structure. Every page leads to one form."
          },
          {
            "heading": "03. Comparing two home pages",
            "text": "An earlier concept opened with the next run and a weekly timetable. That is quick for members who already know their pace.\n\nI changed direction to help new runners. The current page opens with the club and its programmes, because beginners need to know which level suits them before a timetable means anything.",
            "image": "images/ottam-case-wireframes.png",
            "caption": "Wireframes redrawn from the earlier concept and the current site."
          },
          {
            "heading": "04. Keeping the energy, protecting the reading",
            "text": "I used bright colours with restraint: for calls to action, highlights and one full section that introduces the programmes. The rest stays calm so details are easy to read.\n\nPhotography carries most of the movement, so the text doesn't have to.",
            "image": "images/ottam-case-home.jpg",
            "caption": "The hero and the programmes section."
          },
          {
            "heading": "05. Making it easy to join",
            "text": "Joining a club can feel intimidating, so the page breaks it into four steps: choose a programme, book a session, arrive and get ready, then run and improve.",
            "image": "images/ottam-case-join.jpg",
            "caption": "Four steps from first visit to first session."
          },
          {
            "heading": "06. Building it and adapting for mobile",
            "text": "I designed the main layouts for desktop first, then adapted them for phones and kept the same content order. Reusable Figma components kept the pages consistent.\n\nI built the site myself with the help of AI tools, then reviewed it against my designs and corrected interface inconsistencies.",
            "image": "images/ottam-case-mobile.jpg",
            "caption": "Hero, programmes and joining steps on mobile."
          },
          {
            "heading": "07. Improving programme choice",
            "text": "Reviewing the live site on a phone, I found that only the first of five programmes fits on screen. A new runner has to swipe through a carousel to compare them, and the cards don't name a level.\n\nMy proposed version stacks the three running levels, says who each one is for, and gives beginners a clear place to start.",
            "image": "images/ottam-case-programs-before-after.jpg",
            "caption": "The live section, and a proposed version that has not been tested yet."
          }
        ]
      },
      "challenge": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "stats": [],
      "questions": [],
      "insights": [],
      "identity": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "identityExtras": [],
      "website": {
        "intro": "Brand guide"
      },
      "slides": [
        {
          "heading": "A runner inside the name",
          "text": "The letter 'a' is drawn as a runner. The lower half of the letter forms the legs in mid-stride, and a head and a reaching arm sit above it. You read the name and see the sport at the same time.\n\nThe other letters lean forward with rounded ends, so the whole word looks like it is moving with the runner. A single dark outline keeps the same weight around every shape, which holds the letters and the figure together as one mark.",
          "image": "images/ottam-brand-guidelines-5.png",
          "caption": "The full logo, with a dark outline and a white fill."
        },
        {
          "heading": "Three versions for different spaces",
          "text": "The full logo is the main version, used wherever the name needs to appear. The runner also works alone as an icon for the app, favicon and avatar, where the name is already nearby.\n\nThe wordmark drops the head and arm for quieter, text-led spaces. The 'a' keeps its stride, so it still belongs to the same family.",
          "image": "images/ottam-brand-guidelines-8.png",
          "caption": "Full logo, icon and wordmark."
        },
        {
          "heading": "Colour that signals action",
          "text": "Ink and Chalk do most of the work. Sprint, a bright orange, is the main accent for energy and calls to action. Volt adds highlights, and Sky gives a calmer supporting fill. White is reserved for the inside of the logo.",
          "image": "images/ottam-brand-guidelines-13.png",
          "caption": "Ink, Chalk, Sprint, Volt and Sky."
        },
        {
          "heading": "Type with the same energy",
          "text": "Bricolage Grotesque sets the headlines in heavy weights that match the bold shapes of the logo. DM Sans handles body text and labels, so practical details stay easy to read.",
          "image": "images/ottam-brand-guidelines-16.png",
          "caption": "The type scale, from display to label."
        },
        {
          "heading": "The identity in use",
          "text": "The icon, wordmark, colours and type come together across an app icon, a social post, a business card and the website.",
          "image": "images/ottam-brand-guidelines-19.png",
          "caption": "Example applications from the brand guide."
        }
      ],
      "campaign": {
        "intro": "",
        "caption": ""
      },
      "posts": [],
      "outcomes": [
        {
          "title": "A mark with a meaning",
          "text": "A runner inside the letter 'a' links the name, the logo and the sport."
        },
        {
          "title": "One clear way to join",
          "text": "Four focused pages that all lead to the same short form."
        },
        {
          "title": "Energy without clutter",
          "text": "Bright colour is saved for actions and key moments, so practical details stay readable."
        }
      ],
      "closing": {
        "text": "This project taught me to treat brand personality and usability as partners. The brand brings people in, and the structure helps them decide.\n\nNext, I would measure how many first-time runners reach the join form, and which programme they choose.",
        "ctaLabel": "",
        "ctaUrl": ""
      }
    }
  },
  {
    "id": "acme-interiors",
    "client": "Acme Interiors",
    "title": "Repositioning an interiors firm from builder to design partner",
    "industry": "Interiors",
    "year": "2026",
    "summary": "Acme's website made it look like a construction business. I redesigned the logo, the visual identity and the website so it reads as a corporate interior design partner.",
    "tags": [
      "Brand identity",
      "UX/UI design",
      "Website redesign"
    ],
    "cats": [
      "brand",
      "logo-design",
      "web"
    ],
    "colors": {
      "a": "#ff0000",
      "b": "#8A4B25",
      "base": "#1E1A14"
    },
    "image": "images/acme-preview-image.png",
    "featured": true,
    "case": {
      "enabled": true,
      "role": "Lead Designer",
      "sub": "Acme Interiors designs corporate offices, but its website read like a construction company's. I led the new identity and website from first logo sketch to final layouts.",
      "badge": "",
      "liveLabel": "acme interiors",
      "liveUrl": "",
      "quote": {
        "text": "The rebranding brought a fresh perspective to ACME Interiors. The attention to detail, thoughtful design decisions, and consistency across the brand identity and website helped us establish a more refined direction for the company. The entire process was handled with creativity, professionalism, and a clear understanding of our vision.",
        "by": "Komal, Marketing Lead"
      },
      "gallery": [
        {
          "label": "",
          "caption": "The new identity and website.",
          "image": "images/interior-match-cut-1920x1080.mp4",
          "a": "#EFE3C8",
          "b": "#D9BE8A"
        }
      ],
      "summary": [
        {
          "label": "Problem",
          "text": "An outdated identity, unclear positioning, and a website that presented Acme as a builder instead of a corporate interiors firm."
        },
        {
          "label": "My role",
          "text": "Lead designer: logo, visual identity, brand guidelines, website design and mobile layouts."
        },
        {
          "label": "Key decision",
          "text": "Change the story from \"We did this\" to \"We can do this\", so services and stages come before past projects."
        },
        {
          "label": "What I made",
          "text": "A new logo and brand guide, a redesigned website, and reusable Figma components."
        }
      ],
      "brief": {
        "lead": "How do you show a company as a design partner when its website reads like a builder's?",
        "text": "The existing identity had become outdated, with inconsistent visual elements and unclear positioning.\n\nThe goal was a premium, professional and minimal identity, and a website that explains what the company can do, for whom, and how.\n\nThree areas needed the most attention:\n1. Brand perception: showing Acme's expertise in corporate interiors.\n2. Content hierarchy: making services easy to understand.\n3. Project presentation: showing experience more clearly."
      },
      "process": {
        "blocks": [
          {
            "heading": "01. Redrawing a familiar logo",
            "text": "The hardest part was making the logo feel new without losing what people already recognised.\n\nI explored around 40 directions, shortlisted four, and developed one with the client. It keeps the geometric foundation of the old mark, and brings in the client's idea of wind energy while still feeling architectural.",
            "image": "images/acme-case-logo.png",
            "caption": "The previous logo and the new one."
          },
          {
            "heading": "02. Building the visual language",
            "text": "The identity had to feel creative and still be credible to corporate clients.\n\nPumpkin Orange #FE7F2D brings energy. Charcoal #233D4D adds trust and stability. Mangelic, a serif typeface, gives the brand a more established voice.\n\nI wrote guidelines so the system stays consistent across digital and print.",
            "image": "images/color-palette---6.png",
            "caption": "The core palette from the brand guide."
          },
          {
            "heading": "03. Changing the story",
            "text": "I kept the existing sitemap and changed what each page says first.\n\nA projects-first page tells visitors \"We did this\" and leaves them to work out what the company offers. I moved to \"We can do this\", so a visitor sees services, stages and sectors before they are asked to enquire.",
            "image": "images/acme-case-wireframes.png",
            "caption": "Wireframes drawn after the build to compare the two approaches."
          },
          {
            "heading": "04. Making the offer easy to scan",
            "text": "Six services are shown together in one grid, each with a short plain description. The next section explains how a project runs in four stages, from brief to handover.",
            "image": "images/acme-case-services.png",
            "caption": "Services and project stages on the redesigned home page."
          },
          {
            "heading": "05. Designing for mobile",
            "text": "I designed dedicated mobile layouts, adjusting type size, spacing and content order for small screens. Reusable components keep the interface consistent.",
            "image": "images/acme-case-mobile.jpg",
            "caption": "Home, services and enquiry form on mobile."
          },
          {
            "heading": "06. Improving mobile navigation",
            "text": "Reviewing the live site on a phone, I found that the menu disappears. Only the logo and \"Start a project\" remain, so a visitor who wants to check services or past work has to scroll or use the footer.\n\nMy proposed version adds a menu button with the same five sections as desktop, and keeps the main action in view.",
            "image": "images/acme-case-menu-before-after.png",
            "caption": "The live mobile header, and a proposed version that has not been tested yet."
          }
        ]
      },
      "challenge": {
        "text": "",
        "image": "",
        "caption": ""
      },
      "stats": [],
      "questions": [],
      "insights": [],
      "identity": {
        "text": "",
        "image": "images/acme-website-hero-section.png",
        "caption": "The home page opens with what Acme does, next to a model of a finished office."
      },
      "identityExtras": [
        {
          "image": "images/acme-website-2.png",
          "caption": "Scrolling moves through the office, one area at a time."
        },
        {
          "image": "images/acme-website-contact.png",
          "caption": "The enquiry form asks for office size, so the first reply can be useful."
        }
      ],
      "website": {
        "intro": "Brand Guide"
      },
      "slides": [
        {
          "image": "images/cover---12.png",
          "caption": "Brand guide cover"
        },
        {
          "image": "images/mark-construction---4.png",
          "caption": "Logo versions"
        },
        {
          "image": "images/logo-grid---3.png",
          "caption": "Logo grid"
        },
        {
          "image": "images/typography---6.png",
          "caption": "Typography"
        },
        {
          "image": "images/business-cards---2.png",
          "caption": "Business cards"
        }
      ],
      "campaign": {
        "intro": "",
        "caption": ""
      },
      "posts": [],
      "outcomes": [
        {
          "title": "A clearer position",
          "text": "The website now leads with services, stages and sectors instead of finished projects alone."
        },
        {
          "title": "A recognisable new mark",
          "text": "One logo, chosen from around 40 directions, that keeps a link to the old one."
        },
        {
          "title": "A system to build on",
          "text": "Brand guidelines and reusable Figma components for consistent pages and materials."
        }
      ],
      "closing": {
        "text": "This project strengthened how I balance client expectations with design rationale, and explain my decisions clearly.\n\nNext, I would measure how many visitors start an enquiry, and whether those enquiries are for design work rather than construction alone.",
        "ctaLabel": "Visit the Site",
        "ctaUrl": ""
      }
    }
  }
];
