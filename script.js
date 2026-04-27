const checklistData = [
  {
    category: "Business Goals",
    items: [
      "Define the main business problems the CRM should solve.",
      "Identify which teams will use the CRM day to day.",
      "List the outcomes that would make the CRM successful.",
      "Decide which current manual processes should be replaced."
    ]
  },
  {
    category: "Customer Data",
    items: [
      "List the customer fields the business needs to store.",
      "Identify required company, contact, and account information.",
      "Decide which data should be mandatory before saving a record.",
      "Document where existing customer data lives today."
    ]
  },
  {
    category: "Sales Pipeline",
    items: [
      "Define each stage of the sales pipeline.",
      "Clarify what must happen before a deal moves forward.",
      "Identify which pipeline activities should be tracked.",
      "Decide how lost, paused, and won opportunities should be handled."
    ]
  },
  {
    category: "Lead Management",
    items: [
      "Define how new leads enter the CRM.",
      "Identify lead sources that need tracking.",
      "Decide how leads should be assigned to team members.",
      "Document when a lead should become a qualified opportunity."
    ]
  },
  {
    category: "Contact Management",
    items: [
      "Define how contacts should relate to companies or accounts.",
      "Identify communication history that should be visible.",
      "Decide how duplicate contacts should be handled.",
      "List important contact tags, segments, or categories."
    ]
  },
  {
    category: "Task and Follow-Up Tracking",
    items: [
      "Define the follow-up tasks users need to create.",
      "Decide when reminders should be triggered.",
      "Identify recurring tasks for sales or service workflows.",
      "Document how overdue activities should be shown."
    ]
  },
  {
    category: "Reporting and Dashboards",
    items: [
      "List the most important sales and customer metrics.",
      "Define reports needed by owners, managers, and staff.",
      "Decide which dashboards should be visible on login.",
      "Identify data filters needed for useful reporting."
    ]
  },
  {
    category: "Integrations",
    items: [
      "List email, calendar, accounting, or marketing tools to connect.",
      "Identify data that should sync between systems.",
      "Decide whether integrations need one-way or two-way sync.",
      "Document any legacy systems the CRM must replace or support."
    ]
  },
  {
    category: "User Roles and Permissions",
    items: [
      "List each user role that needs access to the CRM.",
      "Define what each role can view, create, edit, or delete.",
      "Identify administrator permissions and approval needs.",
      "Decide whether outside vendors need limited access."
    ]
  },
  {
    category: "Security and Data Access",
    items: [
      "Define which customer data is sensitive or restricted.",
      "Decide whether two-factor authentication should be required.",
      "Document data retention and deletion requirements.",
      "Identify audit logs or access history the CRM should keep."
    ]
  }
];

const STORAGE_KEY = "prologicaCustomCrmPlanningChecklist";

const checklistEl = document.getElementById("checklist");
const progressPercentageEl = document.getElementById("progressPercentage");
const progressFillEl = document.getElementById("progressFill");
const readinessLevelEl = document.getElementById("readinessLevel");
const resetButton = document.getElementById("resetButton");

function getSavedState() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveState(state) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getItemId(categoryIndex, itemIndex) {
  return `crm-item-${categoryIndex}-${itemIndex}`;
}

function renderChecklist() {
  const savedState = getSavedState();

  checklistData.forEach((group, categoryIndex) => {
    const card = document.createElement("article");
    card.className = "category-card";

    const heading = document.createElement("h2");
    heading.textContent = group.category;

    const list = document.createElement("ul");
    list.className = "checklist-items";

    group.items.forEach((item, itemIndex) => {
      const itemId = getItemId(categoryIndex, itemIndex);
      const listItem = document.createElement("li");
      listItem.className = "checklist-item";

      const label = document.createElement("label");
      label.setAttribute("for", itemId);

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.id = itemId;
      checkbox.checked = Boolean(savedState[itemId]);

      const labelText = document.createElement("span");
      labelText.textContent = item;

      label.append(checkbox, labelText);
      listItem.appendChild(label);
      list.appendChild(listItem);
    });

    card.append(heading, list);
    checklistEl.appendChild(card);
  });
}

function updateProgress() {
  const checkboxes = Array.from(document.querySelectorAll('input[type="checkbox"]'));
  const checkedCount = checkboxes.filter((checkbox) => checkbox.checked).length;
  const percentage = checkboxes.length ? Math.round((checkedCount / checkboxes.length) * 100) : 0;

  progressPercentageEl.textContent = `${percentage}%`;
  progressFillEl.style.width = `${percentage}%`;

  readinessLevelEl.classList.remove("readiness-low", "readiness-medium", "readiness-high");

  if (percentage < 40) {
    readinessLevelEl.textContent = "Not Ready Yet";
    readinessLevelEl.classList.add("readiness-low");
  } else if (percentage < 70) {
    readinessLevelEl.textContent = "Needs More Planning";
    readinessLevelEl.classList.add("readiness-medium");
  } else {
    readinessLevelEl.textContent = "Ready for CRM Build Discussion";
    readinessLevelEl.classList.add("readiness-high");
  }
}

function handleChecklistChange(event) {
  if (event.target.type !== "checkbox") {
    return;
  }

  const savedState = getSavedState();
  savedState[event.target.id] = event.target.checked;
  saveState(savedState);
  updateProgress();
}

function resetChecklist() {
  localStorage.removeItem(STORAGE_KEY);
  document.querySelectorAll('input[type="checkbox"]').forEach((checkbox) => {
    checkbox.checked = false;
  });
  updateProgress();
}

renderChecklist();
updateProgress();

checklistEl.addEventListener("change", handleChecklistChange);
resetButton.addEventListener("click", resetChecklist);
