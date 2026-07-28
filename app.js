(function () {
  "use strict";

  function activateByData(buttonSelector, panelPrefix, dataKey) {
    const buttons = Array.from(document.querySelectorAll(buttonSelector));
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const value = button.dataset[dataKey];
        buttons.forEach((item) => item.classList.toggle("active", item === button));
        document.querySelectorAll(`[id^="${panelPrefix}"]`).forEach((panel) => {
          panel.classList.toggle("active", panel.id === `${panelPrefix}${value}`);
        });
      });
    });
  }

  activateByData("[data-method]", "method-", "method");
  activateByData("[data-example]", "example-", "example");
  activateByData("[data-phase]", "phase-", "phase");

  const feedbackCopy = {
    schema: "Schema errors should primarily supervise the tool-name and argument syntax spans. They should not perturb unrelated prose or visual-design tokens.",
    execution: "Execution failures supervise the selected tool and the concrete arguments implicated by the returned error or verifier result.",
    state: "State-transition feedback targets payload fields that changed—or failed to change—the environment state requested by the user.",
    visual: "Visual feedback is delayed and less certain. It should target the mutating call and code/style arguments connected to the visible defect.",
    efficiency: "Efficiency feedback targets the decision to call a tool and the reasoning/tool-name spans that produced redundant inspection or looping."
  };

  const feedbackTargets = {
    schema: ["tool", "args"],
    execution: ["tool", "args"],
    state: ["args"],
    visual: ["args"],
    efficiency: ["reason", "tool"]
  };

  const feedbackButtons = Array.from(document.querySelectorAll("[data-feedback]"));
  const tokenGroups = Array.from(document.querySelectorAll("[data-token-group]"));
  const feedbackDescription = document.getElementById("feedback-description");

  function selectFeedback(name) {
    feedbackButtons.forEach((button) => button.classList.toggle("active", button.dataset.feedback === name));
    const targets = feedbackTargets[name] || [];
    tokenGroups.forEach((group) => group.classList.toggle("highlight", targets.includes(group.dataset.tokenGroup)));
    if (feedbackDescription) feedbackDescription.textContent = feedbackCopy[name] || "";
  }

  feedbackButtons.forEach((button) => button.addEventListener("click", () => selectFeedback(button.dataset.feedback)));
  if (feedbackButtons.length) selectFeedback(feedbackButtons[0].dataset.feedback);

  const costTurns = document.getElementById("cost-turns");
  const costPairs = document.getElementById("cost-pairs");
  const costOutput = document.getElementById("cost-output");
  const costLabel = document.getElementById("cost-label");

  function updateCost() {
    if (!costTurns || !costPairs || !costOutput || !costLabel) return;
    const turns = Math.max(1, Number(costTurns.value));
    const selected = Math.min(turns, Math.max(1, Number(costPairs.value)));
    const denseTeacherPairs = turns;
    const selectedTeacherPairs = selected;
    const teacherReduction = 100 * (1 - selectedTeacherPairs / denseTeacherPairs);
    const retryEnvAttempts = 2;
    const proposedEnvAttempts = 1;
    const envReduction = 100 * (1 - proposedEnvAttempts / retryEnvAttempts);
    costOutput.textContent = `${teacherReduction.toFixed(0)}% fewer selected teacher pairs than dense per-turn SDPO; ${envReduction.toFixed(0)}% fewer environment attempts than the current retry baseline.`;
    costLabel.textContent = `${turns} action turns · top-${selected} selected`;
  }

  [costTurns, costPairs].forEach((input) => input && input.addEventListener("input", updateCost));
  updateCost();

  const copyButtons = document.querySelectorAll("[data-copy]");
  copyButtons.forEach((button) => {
    button.addEventListener("click", async () => {
      const selector = button.dataset.copy;
      const target = document.querySelector(selector);
      if (!target) return;
      try {
        await navigator.clipboard.writeText(target.textContent.trim());
        const original = button.textContent;
        button.textContent = "Copied";
        setTimeout(() => { button.textContent = original; }, 1200);
      } catch (_) {
        button.textContent = "Select manually";
      }
    });
  });
})();
