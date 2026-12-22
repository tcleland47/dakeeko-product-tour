(function (root, data) {
  if (typeof module === 'object' && module.exports) module.exports = data;
  else root.DakeekoTourCatalog = data;
})(typeof window === 'undefined' ? globalThis : window, {
  "version": "v2026.12.21",
  "chapters": [
    {
      "id": "workspace",
      "title": "Workspace and navigation",
      "features": [
        {
          "id": "start",
          "title": "Choose the right workspace",
          "route": "dashboard",
          "path": "Workspace selector → Client workspace → Dashboard",
          "steps": [
            "Select the workspace name near the top of the page to open the menu. The dropdown lists the client workspaces you can access.",
            "Select the client you want to work in. Here, that is Northstar Defense. Read the workspace name at the top of the page to confirm your selection.",
            "Open Dashboard to review progress for that workspace. Check the workspace name again whenever you switch clients."
          ]
        },
        {
          "id": "setup",
          "title": "Set up company details",
          "route": "team",
          "path": "Team → Company Information",
          "steps": [
            "Open Team and choose Edit under Company Information. Enter the legal organization name and the identifiers used on its reports.",
            "Review the company profile before saving. Open a report preview and confirm that the name and identifiers belong to this client."
          ]
        },
        {
          "id": "checklist",
          "title": "Resume onboarding",
          "route": "guide",
          "path": "Help → Show workspace setup checklist",
          "steps": [
            "Open the workspace setup checklist on Dashboard. Work through company details, the Microsoft connection, the system boundary, policies and control assessments.",
            "After a task, return to the checklist to see which items are complete. If you previously hid it, use Show workspace setup checklist in Help."
          ]
        },
        {
          "id": "level",
          "title": "Choose your CMMC level",
          "route": "dashboard",
          "path": "Dashboard → Level selector",
          "steps": [
            "Verify the applicable assessment level with the program owner, then choose that level in the workspace.",
            "For Level One, open the readiness assessment and review each applicable practice. For Level Two, open Controls and the detailed objectives.",
            "Check the level again before interpreting totals or exporting a report."
          ]
        },
        {
          "id": "search",
          "title": "Find tools, controls and release notes",
          "route": "guide",
          "path": "Header → Search / What’s New",
          "steps": [
            "Open header Search, or press Control K on Windows or Command K on a Mac. Try a control ID, a task, or a tool such as Trust Center.",
            "Select the matching result and verify the destination workspace. In What’s New, search for an integration name or a dated version to see when its workflow changed."
          ]
        },
        {
          "id": "demo",
          "title": "Run an MSP walkthrough with fictional clients",
          "path": "Website → Try interactive demo   ·   In the app → Help → Full application demo",
          "route": "guide",
          "steps": [
            "On the homepage, select Try interactive demo. No signup or trial is required.",
            "The MSP walkthrough opens with fictional clients. Close the walkthrough to explore the full demo, or exit to clear your session. We keep statistics on views and actions for 90 days, excluding typed details.",
            "In Help, open the full application demo and select MSP walkthrough. Choose a fictional client or connect the sample tenant.",
            "In Baselines, name your standard, choose Windows settings and select clients. Compare them before creating any policies.",
            "Review the comparison. Create only the missing policies, then approve the pilot separately for each client.",
            "Inspect the device results. Fix issues and recheck to collect fresh evidence.",
            "Open Evidence to compare the original receipt with the new one. Review supporting controls without changing assessment scores.",
            "In Microsoft 365, review a difference, confirm the fix and check the result for this client.",
            "In Incidents, claim the case and investigate. Contain the incident, then resolve it after checking the response.",
            "Keep internal notes private. Review the client update and approve the exact wording for the report.",
            "Check the selected client and download the sample PDF. Exit the demo to clear the session."
          ]
        }
      ]
    },
    {
      "id": "scope",
      "title": "Inventory and assessment boundary",
      "features": [
        {
          "id": "active-directory",
          "note": "For pilot Group Policy, inspect the organizational unit for inherited policies. If it already inherits the same policy, Dakeeko blocks a duplicate direct link. Review the parent link in Group Policy Management.",
          "title": "Connect a client’s Active Directory",
          "route": "assets",
          "path": "Devices & Users → Active Directory",
          "steps": [
            "In Devices and Users, open Active Directory. Confirm the client, then pair the signed Windows connector with a single delegated organizational unit.",
            "Start with read access. After the first sync, review the domain, the last contact time, and any locked or inactive accounts.",
            "In Sync settings, enable only the writes you have delegated locally. For hybrid users, select verification with the connected Microsoft tenant.",
            "Use Templates to plan onboarding or offboarding for this client. Create new users disabled, then review each group and activation separately."
          ]
        },
        {
          "id": "directory-approval",
          "title": "Review and verify a directory change",
          "route": "assets",
          "path": "Devices & Users → Active Directory → Activity & evidence",
          "steps": [
            "In this example, Alex is locked out. Select Inspect and verify the person’s identity before continuing.",
            "Confirm the sign-in address and memberships. Choose Unlock account.",
            "Record the ticket number. If the work needs a maintenance window, choose a start time, then select Review change.",
            "Compare the current and proposed states. An administrator must approve this request. Enabling an account or changing a policy requires a second person.",
            "Refresh Activity and evidence. A fresh directory sync confirms the unlock. Open the receipt to check the result. Control decisions stay with the assessor."
          ]
        },
        {
          "id": "assets",
          "title": "Build and reconcile the asset inventory",
          "route": "assets",
          "path": "Microsoft 365 → Connections → Sync · Devices & Users → Asset inventory tools",
          "steps": [
            "Open Microsoft 365 → Connections in the client workspace. Confirm the tenant and select Sync to collect Intune devices and Entra users.",
            "In Devices & Users, open Asset inventory tools. Check synced device and user matches, then select the intended records.",
            "Choose the import scope, whether the device handles controlled unclassified information, and its location. Choose Import selected. Other assets can use Add Asset or Bulk Upload CSV."
          ]
        },
        {
          "id": "email-dns",
          "title": "Check email DNS and save evidence",
          "route": "assets",
          "path": "Devices & Users → Email DNS check",
          "steps": [
            "In Devices & Users, check the workspace and open Email DNS check.",
            "Enter a domain and optional DKIM selector, then choose Check DNS.",
            "Review SPF, DMARC and DKIM. Here, the DMARC policy is set to monitoring only. Select Save DNS proof to Evidence Library to keep the snapshot."
          ]
        },
        {
          "id": "asset-controls",
          "title": "Link assets to a control",
          "route": "controls",
          "path": "Controls → Open control → Linked assets",
          "steps": [
            "Open the control in the selected workspace and inspect its linked assets. Search for a known inventory record and verify its identity before linking it.",
            "Read the asset’s scope and owner alongside the implementation statement. Reopen the control to see which assets the evidence actually covers."
          ]
        },
        {
          "id": "boundary",
          "title": "Draw, validate and approve the system boundary",
          "route": "system-boundary",
          "path": "System Boundary → Diagram",
          "steps": [
            "Start with an asset-generated diagram or apply a boundary template. Review each component and add the flows that carry information between systems.",
            "Add trust boundaries and label the direction of the flows. Validate the diagram and resolve flagged connections.",
            "Save a draft, review its version, then approve the reviewed version. Use PNG or PDF export to retain the diagram used in the assessment."
          ]
        },
        {
          "id": "responsibilities",
          "title": "Build the Customer Responsibility Matrix",
          "route": "crm",
          "path": "CRM → Customer Responsibility Matrix",
          "steps": [
            "Open the responsibility matrix for the client. For each control, identify the work performed by the customer, its provider, or both.",
            "Record the division of work in the responsibility narrative. Review shared items with the client and compare the resulting assignments with the control and SSP."
          ]
        },
        {
          "id": "crm-templates",
          "title": "Import, export and reuse matrix templates",
          "route": "crm",
          "path": "CRM → Templates and import / export",
          "steps": [
            "Choose the appropriate saved matrix for a managed client or a one-time deployment. Inspect the proposed responsibilities against the engagement before applying it.",
            "Export the current matrix before bulk work. Use the import format shown in the workspace, preview the rows, and review updated controls afterward.",
            "Retain separate named templates when the continuing provider responsibilities differ."
          ]
        }
      ]
    },
    {
      "id": "frameworks",
      "title": "Framework walkthroughs and crosswalks",
      "features": [
        {
          "id": "intro-cmmc",
          "title": "CMMC Level 2",
          "route": "frameworks/cmmc",
          "path": "Frameworks → CMMC Level 2",
          "steps": [
            "Select the client you want to assess. Open Frameworks and choose CMMC. The level selector belongs to this workspace. This walkthrough follows a Level Two control from the control list into evidence review.",
            "Open Controls and find three point one point one. Open its assessment to see the access requirement and its objectives. Review each objective against the people, processes, and devices inside the assessment boundary.",
            "Open Evidence for the control. Check the source, date, and scope of each linked item. For access control, a current list of authorized users and a completed access review support different parts of the decision.",
            "Return to the assessment. Record which objectives the evidence supports, explain any gaps in your implementation notes, and review the overall status before saving. Reopen the control to check what the next reviewer will see."
          ]
        },
        {
          "id": "intro-nist-csf-2-0",
          "title": "NIST CSF 2.0",
          "route": "frameworks/nist-csf-2.0",
          "path": "Frameworks → NIST CSF 2.0",
          "steps": [
            "In the selected client workspace, open Frameworks and choose NIST CSF two point zero. The current and target profile is where you turn a broad cybersecurity goal into a specific improvement.",
            "Open Current and target profile. Pick one outcome. Describe the current state using evidence, then select the target state you want the client to reach. A gap between the two is a candidate for work.",
            "Open Risks and linked actions. Look for an action connected to that gap. Review its owner and timing. A useful action describes what will change and the evidence you expect to collect afterward.",
            "Open Quarterly client review. Compare progress with the previous review, identify remaining gaps, and record the next decisions. Use the same profile at the next meeting so the client can see what changed."
          ]
        },
        {
          "id": "intro-iso-27001-2022",
          "title": "ISO 27001",
          "route": "frameworks/iso-27001-2022",
          "path": "Frameworks → ISO 27001",
          "steps": [
            "Choose ISO twenty-seven thousand one in Frameworks. This is the workspace for your information security management system. Start by confirming which services, people, and locations the program covers.",
            "Open Program scope. Give the program an owner and describe the boundaries in enough detail for another reviewer to understand them. Use this scope when you evaluate risks and decide which practices apply.",
            "Open the applicability register. Review a practice in context, record why it applies or why you have excluded it, and identify the evidence behind the decision. Use your organization’s licensed references when reviewing formal requirements.",
            "Open Management reviews. Record the issues leadership considered, the decisions made, and the actions to follow up. The next review can use those records to check whether the decisions were carried out."
          ]
        },
        {
          "id": "intro-soc-2",
          "title": "SOC 2",
          "route": "frameworks/soc-2",
          "path": "Frameworks → SOC 2",
          "steps": [
            "Open Frameworks and choose SOC Two. This program organizes the controls and evidence you will discuss with your independent auditor. Start with the system your organization actually delivers.",
            "Open System description. Describe the service, the system boundary, and the responsibilities of the people and providers involved. Keep the description consistent with the period and commitments you plan to review.",
            "Open Control library. Find a starter control relevant to your service. Customize its description to explain who performs the activity, how often it happens, and what evidence it produces.",
            "Open Auditor requests. Track what the auditor asked for, who owns the response, and which evidence covers the requested period. Review the evidence before marking the request fulfilled."
          ]
        },
        {
          "id": "intro-hipaa",
          "title": "HIPAA",
          "route": "frameworks/hipaa",
          "path": "Frameworks → HIPAA",
          "steps": [
            "Choose HIPAA from the framework gallery. Use sanitized descriptions and reference identifiers throughout this program. Keep patient information in your organization’s approved systems.",
            "In Program scope, identify the organization’s role and the operations that belong in this review. Record who owns security and privacy responsibilities so each follow-up has a clear point of contact.",
            "Open Information flows. Describe a representative flow between systems or providers, the people responsible for it, and the safeguards involved. A process description is enough for the walkthrough.",
            "Open Safeguards and assessments. Review one safeguard against the documented flow, link sanitized supporting evidence, and record any remaining work. Route the record to the appropriate reviewer."
          ]
        },
        {
          "id": "intro-pci-dss-4-0-1",
          "title": "PCI DSS 4.0.1 preparation",
          "route": "frameworks/pci-dss-4.0.1",
          "path": "Frameworks → PCI DSS 4.0.1 preparation",
          "steps": [
            "Select PCI DSS preparation in Frameworks. Use the workspace to organize your payment environment, responsible parties, and supporting evidence. Begin with a single payment channel.",
            "Open Payment channels and scope. Describe how the payment flows, which systems participate, and where a service provider takes responsibility. Use a process description and keep payment card numbers out of the workspace.",
            "Open Provider responsibilities. Identify which activities the provider performs, which your organization performs, and where you share the work. Record the source you used to verify the division of responsibilities.",
            "Open Testing and scan evidence. Review the test date, its scope, and the follow-up on any findings. Link the supporting record and track outstanding work for the next review with your assessor."
          ]
        },
        {
          "id": "intro-ftc",
          "title": "FTC Safeguards crosswalk",
          "route": "frameworks/ftc",
          "path": "Frameworks → Crosswalk → FTC Safeguards",
          "steps": [
            "In Frameworks, find the tools beneath the framework cards and choose FTC Safeguards. This workbench organizes a review of the safeguards program using the records in the selected client workspace.",
            "Use the readiness summary to locate items that need attention. The summary is a starting point. Choose a requirement and read the actual artifact it asks the reviewer to identify.",
            "Read across the row from the requirement to the supporting records. Check that each file describes the correct program, covers the relevant period, and shows the activity the requirement calls for.",
            "Use the available evidence or follow-up action on the relevant row. If the program needs adjustment, record the decision, owner, and due date so the next reviewer can trace what changed."
          ]
        },
        {
          "id": "intro-rev3",
          "title": "NIST SP 800-171 Rev. 3 transition",
          "route": "frameworks/rev3",
          "path": "Frameworks → NIST SP 800-171 Rev. 3 transition",
          "steps": [
            "From Frameworks, choose NIST eight hundred one seventy-one Revision Three below the program cards. Use this workbench to trace a Revision Two control into its Revision Three destinations.",
            "Review the transition summary and table. Some source controls have more than one destination. Read the mapping and its notes before deciding whether earlier evidence can support the new review.",
            "Read across a source control row. Check the destination identifiers, the transition notes, and whether the row calls for organization-defined parameters. Identify which decisions your organization still needs to document.",
            "Choose Record parameters, or open the existing parameter record. Document the chosen value, scope, rationale, and reviewer. Save the task when the decision is ready, then return to the mapping for follow-up."
          ]
        },
        {
          "id": "intro-crosswalk",
          "title": "Cross-framework evidence drafts",
          "route": "frameworks/crosswalk",
          "path": "Frameworks → Cross-framework evidence drafts",
          "steps": [
            "In Frameworks, choose Open Crosswalk Matrix below the program cards. Use this tool when evidence already collected for one control might also be useful in another framework.",
            "Find the source control in the matrix. Read the row across the destination frameworks. Each mapping points to a relationship the reviewer can investigate.",
            "Examine the destination and coverage information for the source row. Compare the evidence’s scope, date, and activities with what the destination actually needs.",
            "Where a draft is available, expand Review draft and read the suggested narrative. Verify the underlying records before using it in a destination assessment. The destination reviewer makes the control decision."
          ]
        }
      ]
    },
    {
      "id": "controls",
      "title": "Assessments, evidence and remediation",
      "features": [
        {
          "id": "controls",
          "title": "Assess a control and its objectives",
          "route": "controls",
          "path": "Controls → Access Control → Open control",
          "steps": [
            "Open the Access Control family and control 3.1.1. Read the requirement and examine each assessment objective against the systems and people in scope.",
            "Review implementation notes, linked assets and supporting evidence. Record the basis for each objective and review the overall status.",
            "Reopen the saved control and compare its objective results with Dashboard."
          ]
        },
        {
          "id": "scores",
          "title": "Interpret status, gaps and SPRS",
          "route": "reports/gap-assessment",
          "path": "Reports → Gap Assessment",
          "steps": [
            "Open Reports → Gap Assessment. In Gap Assessment v2, compare SPRS and compliance, then distinguish Not Met controls from those still Unassessed.",
            "Choose a family and filter by status, severity, or AI review. Switch the effort estimate to Assessed to focus on findings already reviewed.",
            "Read the remediation steps and evidence request on each card. Open the control, link evidence, or create a POA&M to track the work."
          ]
        },
        {
          "id": "library",
          "title": "Upload, link and download evidence",
          "route": "evidence-library",
          "path": "Compliance → Evidence Library → AI Scan Unlinked",
          "steps": [
            "Open Evidence Library in the client workspace. Upload a file once, preview the original and use the link icon to attach it to a control.",
            "Filter by Unlinked or search by filename. Choose Scan with AI for one file, or AI Scan Unlinked for a batch. Review the suggested mappings and missing evidence before applying changes.",
            "Use Analysis history to revisit the results. Select files for Download selected (ZIP), or use Download all (ZIP) for the whole library."
          ]
        },
        {
          "id": "requests",
          "title": "Request missing client evidence",
          "route": "controls",
          "path": "Evidence requests → Review returned files",
          "steps": [
            "Identify exactly which objective lacks support and describe the artifact and period you need. Use the evidence request workflow and choose the intended client recipient.",
            "Review the returned file in the workspace before linking it. Confirm that the evidence addresses the requested period and record any remaining gap."
          ]
        },
        {
          "id": "analyzer",
          "title": "Apply an Evidence Analyzer review",
          "route": "controls",
          "path": "Evidence Analyzer → Review AI Apply Options",
          "steps": [
            "Launch the Evidence Analyzer directly from an uploaded document in the Evidence Library or from Keeko AI, then inspect the suggested control links, status changes, notes and objectives. Review the proposed change for each selected control.",
            "Use Link Evidence Only to retain the files without updating the assessment. Choose Apply AI Changes when the selected assessment edits have been reviewed.",
            "Read the receipt for newly met, already met and pending objectives. Open View affected controls and compare the saved results with the dashboard."
          ]
        },
        {
          "id": "findings",
          "title": "Review integration findings",
          "route": "integrations",
          "path": "Integrations → Items to Review",
          "steps": [
            "In Integrations, open Items to Review. Filter current findings by provider, severity or action and look for the affected control.",
            "Compare the latest tenant observations with the control requirement. Check when the data was collected, what was in scope and which exceptions apply.",
            "Open manual steps and source details. Choose Review in control to check the assessment objectives and supporting evidence before making a decision.",
            "To prepare implementation notes, filter the Microsoft 365 results first. When Generate notes for all mapped findings is available, check the count shown for the current view before continuing."
          ]
        },
        {
          "id": "poams",
          "title": "Open, track and close a POA&M",
          "route": "open-poams",
          "path": "My Work → Open POA&Ms",
          "steps": [
            "Create a POA&M for a confirmed gap. Identify the control and weakness, name the owner, and set milestones and a completion date.",
            "Update the milestones as work proceeds. Attach verification evidence and review the outcome before closing the item.",
            "Find it in Closed POA&Ms and check the corresponding entry in the report export."
          ]
        },
        {
          "id": "tasks",
          "title": "Manage tasks and assignments",
          "route": "tasks",
          "path": "My Work → Add Task",
          "steps": [
            "Open My Work and filter by pending, in progress or completed. Add a task with a clear deliverable, an owner and a due date.",
            "Link it to the relevant control or review when available. Update its status as the work progresses and confirm it appears under the expected filter."
          ]
        },
        {
          "id": "keeko",
          "title": "Ask Keeko and inspect its sources",
          "route": "cmmc-assistant",
          "path": "Keeko AI → This workspace / My clients",
          "steps": [
            "Start in This workspace and ask a specific question about a control, a linked file, or a workflow. Use a suggested question as a starting point and edit it before sending.",
            "Expand Sources for this answer and check that the cited workspace and records are current. Save local terminology or review cadence in Workspace profile.",
            "Authorized provider users can select My clients for a portfolio summary, then open an individual workspace to inspect its evidence."
          ]
        }
      ]
    },
    {
      "id": "policy",
      "title": "Policies and recurring work",
      "features": [
        {
          "id": "policy-builder",
          "title": "Draft and approve policies and procedures",
          "route": "policies",
          "path": "Policies → Policy Builder",
          "steps": [
            "Start at the top of Policy Builder. Choose a family, enter the owner and review cadence, and check the generated policy text. Select Draft and click Save draft.",
            "After approval, enter the approver and approval date, select Approved, and click Save approved policy. Check the evidence-link count under the family cards. Use Save procedure for the implementation steps."
          ]
        },
        {
          "id": "employees",
          "title": "Employee screening, training and policy signatures",
          "route": "policies",
          "path": "Policies → Employee portal",
          "steps": [
            "Open the Employee Compliance and Policy E-Sign Portal. Choose the employee record, review the screening and training entries, and issue the applicable policy for acknowledgment.",
            "Verify the signature record and policy version. For offboarding, record access removal and returned equipment before closing the work."
          ]
        },
        {
          "id": "providers",
          "title": "Track external provider responsibilities",
          "route": "policies",
          "path": "Policies → ESP / CSP Registry",
          "steps": [
            "Open the external service provider and cloud provider registry. Enter the service, its boundary, and the controls or responsibilities it supports.",
            "Review supporting assurance evidence and the shared responsibility matrix. Carry the reviewed service description into the SSP appendix and record any evidence still needed."
          ]
        },
        {
          "id": "trackers",
          "title": "Maintain operational registers",
          "route": "tasks",
          "path": "My Work → Operational trackers",
          "steps": [
            "In an enrolled workspace, open Operational trackers. Choose the register for the work at hand, such as change management, incidents, risks, physical access or inventory.",
            "Open a record, check its owner, linked controls and supporting evidence, then record the next action and review date. Revisit the record through My Work."
          ]
        },
        {
          "id": "reviews",
          "title": "Review due work and accepted risks",
          "route": "tasks",
          "path": "My Work → Due-work calendar & export",
          "steps": [
            "Open the due-work calendar to review upcoming tasks and overdue records. Follow a record to check the accountable person and the underlying evidence.",
            "Use the accepted-risk review queue to revisit the original decision and its expiry. Export the filtered calendar for the review meeting and track resulting decisions in the workspace."
          ]
        },
        {
          "id": "audit-pilot",
          "title": "Run an enrolled weekly audit and policy review",
          "route": "tasks",
          "path": "My Work → Weekly audit / Policy monitoring",
          "steps": [
            "In a workspace enrolled for recurring audits, open the weekly audit and review its scope and outstanding items. Record the supporting evidence, owner and follow-up.",
            "Under Policy monitoring, inspect the selected provider settings, the collection time and the prior observation. A reviewer decides whether a difference needs corrective work. Check its disposition at the next review."
          ]
        }
      ]
    },
    {
      "id": "microsoft",
      "title": "Microsoft 365 and policy deployments",
      "features": [
        {
          "id": "m365-walkthrough",
          "title": "Review Microsoft 365 coverage and choose the next step",
          "route": "m365-operations/overview",
          "path": "Microsoft 365 → Overview",
          "steps": [
            "In Microsoft 365, open Overview. Check the client, cloud, connection status and last successful sync before reviewing service coverage.",
            "Expand a service under Needs attention or Not checked. Check source access, or view sync history to investigate missing data.",
            "Follow the suggested next step. When connected, choose Open Devices & Users to review inventory or select Review Microsoft findings when available."
          ]
        },
        {
          "id": "microsoft-connect",
          "title": "Connect and verify the correct Microsoft cloud",
          "route": "m365-operations/clients",
          "path": "Microsoft 365 → Connections → Setup guide",
          "steps": [
            "Open Connections in the intended workspace. Choose Commercial or GCC High to match the client’s actual Microsoft tenant.",
            "Open Setup Guide and check prerequisites. Have an authorized tenant administrator use Connect Microsoft 365, or send the GCC High consent request when available.",
            "After consent, verify the returned tenant and cloud. Select Sync.",
            "In Microsoft 365, open Sync history and expand Service coverage to see which checks finished and what needs review. MFA registration counts enabled accounts separately from policy enforcement. Missing role schedules and unknown Intune compliance stay unknown."
          ]
        },
        {
          "id": "clients",
          "title": "Connect and select customer tenants",
          "route": "m365-operations/clients",
          "path": "Microsoft 365 → Connections → Managed tenants",
          "steps": [
            "On Connections, scroll to Managed tenants. Search by company or domain, and check the cloud for each client.",
            "Select the intended tenant. Check the domain and connection status before including it in a task.",
            "Review the selected count. Choose task opens Bulk operations, where you can select the appropriate job or tenant check."
          ]
        },
        {
          "id": "current-policies",
          "title": "Read current settings and control mappings",
          "route": "m365-operations/current",
          "path": "Microsoft 365 → Policies → Current policies",
          "steps": [
            "In Microsoft 365 → Policies → Current policies, confirm the workspace and refresh the inventory.",
            "Check Collection coverage. Search by name, setting or control ID and open the matching policy.",
            "Check assignments and compare configured settings with the approved baseline. Follow a control mapping or use Explain on a device."
          ]
        },
        {
          "id": "standard-jobs",
          "title": "Run standard Microsoft jobs",
          "route": "m365-operations/tasks",
          "path": "Microsoft 365 → Bulk operations → Standard jobs",
          "steps": [
            "For selected tenants, open Bulk operations and Standard jobs. Choose Create shared mailbox and review each address before confirming.",
            "For one connected, authorized client, open Devices & Users → Users. Choose Create user or Shared mailbox.",
            "For an offboarding, select the user, confirm their sign-in and choose Offboard user. Check History for individual results before retrying."
          ]
        },
        {
          "id": "commands",
          "title": "Run saved and one-off commands",
          "route": "m365-operations/tasks",
          "path": "Microsoft 365 → Bulk operations → Saved & one-off commands",
          "steps": [
            "Open Saved and one-off commands under Bulk operations. Check the selected client count before reviewing any command.",
            "Expand View PowerShell for a saved command. Read the exact command and verify the intended scope.",
            "Use the one-off field for a single task. Check each tenant and review the results in History before retrying."
          ]
        },
        {
          "id": "tenant-checks",
          "title": "Compare tenant baselines and schedule checks",
          "route": "m365-operations/tasks",
          "path": "Microsoft 365 → Bulk operations → Tenant checks",
          "steps": [
            "After selecting tenants on Connections, open Bulk operations and choose Tenant checks. Verify the selected client count.",
            "Review the saved baseline for guest invitations, security defaults and expected administrators. Select Check selected clients now to compare.",
            "For recurring checks, review the weekday time and time zone before enabling the schedule. Check History for each tenant’s result."
          ]
        },
        {
          "id": "government",
          "title": "Review GCC High readiness and access",
          "route": "m365-operations/overview/readiness",
          "path": "Microsoft 365 → Overview → GCC High readiness",
          "steps": [
            "For a new government workspace, open Microsoft 365 and choose GCC High setup. Follow the guided connection steps.",
            "Once connected, check the tenant in GCC High readiness. Choose Check Microsoft now to collect the latest signals.",
            "In Results, distinguish potential gaps from checks that could not run. Confirm the system boundary before relying on this evidence."
          ]
        },
        {
          "id": "drift",
          "title": "Compare live settings and review drift",
          "route": "m365-operations/drift",
          "path": "Microsoft 365 → Policies → Baselines & drift",
          "steps": [
            "Check the active version. If you have a draft, review it before choosing Approve & Activate Baseline. Compare the approved version against live Intune settings.",
            "In Compliance Automation, the Deployment package also has a Sync and Compare button. Use it when settings are marked Unknown.",
            "Here, the live timeout is thirty minutes and the approved value is fifteen. Expand Evidence needed to see what still needs verification.",
            "Only eligible missing settings can be selected. Review them before creating an unassigned policy. Assign a pilot group separately."
          ]
        },
        {
          "id": "baselines",
          "title": "Import and approve an Intune baseline",
          "route": "m365-operations/drift",
          "path": "Microsoft 365 → Policies → Baselines & drift",
          "steps": [
            "In Microsoft 365, open Policies, then Baselines and drift. Open the Import / Export menu and choose a baseline file or a Microsoft policy folder.",
            "Check the draft’s name, effective date, and comparable settings. For this client, Session Lock should be fifteen minutes.",
            "Save a draft while you review the settings. When the version is approved, select Approve and Activate Baseline.",
            "Look for Approved and Active on the correct version. That makes it the reference for comparisons. It does not deploy a policy."
          ]
        },
        {
          "id": "blueprint-library",
          "title": "Assign a company blueprint across clients",
          "route": "deployment-blueprints",
          "path": "Provider workspace → Management → Baseline library",
          "steps": [
            "As a provider owner or administrator, open Baseline library and select Create baseline. Choose a template source and review the draft.",
            "Select a blueprint, choose Assign clients, check the managed workspaces and save the assignments.",
            "Sync each client, then select Validate all. Review missing data and differences before sharing the deployment plan. Validation does not change client settings."
          ]
        },
        {
          "id": "windows-baseline-library",
          "title": "Deploy a Windows baseline across clients",
          "route": "m365-operations/library",
          "path": "Microsoft 365 → Policies → Baseline Library → Windows & Intune",
          "steps": [
            "Choose Essential, Advanced or Hardened. Select Customize a copy to create a private baseline for your MSP.",
            "Name the baseline, choose the modules and check each value. This example keeps Session Lock and Windows Firewall. Save the private version.",
            "Select Deploy Security Baseline, choose the clients and select Sync and Compare.",
            "Review missing settings, existing values and conflicts for each client. Only missing settings can proceed. Resolve gaps in the live inventory before including a held client.",
            "Choose a small pilot group and verify its device count. Leave the policy unassigned for any client whose pilot group is still being decided.",
            "Confirm each tenant, the proposed settings, licensing and recovery access. Record the reason for the change.",
            "Save the rollout for approval. This step sends no changes to Microsoft.",
            "Open the saved review. Approve creation and assignment separately. After Microsoft verifies a change, check the device results in the client workspace."
          ]
        },
        {
          "id": "cloud-baseline-library",
          "title": "Compare Microsoft 365 cloud baselines across clients",
          "route": "m365-operations/library/cloud",
          "path": "Microsoft 365 → Policies → Baseline Library → Microsoft 365 cloud",
          "steps": [
            "Open the Microsoft 365 cloud tab in Baseline Library. Choose Essential or use Customize a copy to save a private set of checks.",
            "Choose your clients and select Compare cloud settings. Each tenant gets a separate read-only comparison.",
            "Expand a client report. For a difference such as Entra guest invitations, review the current value, proposed restriction and tenant-wide impact.",
            "Confirm the exact client and scope. After approval, enter your reason, acknowledge the change and select Apply and verify.",
            "Check History for Microsoft verification. Recheck an uncertain result before considering any further change. Compare again to refresh the other checks.",
            "Conditional Access pilots start in report-only mode. Review sign-in impact, exclusions and emergency access before enforcement. Imported reports provide context for review."
          ]
        },
        {
          "id": "policy-coverage",
          "title": "Review policy coverage across all seven frameworks",
          "route": "m365-operations/library/coverage",
          "path": "Microsoft 365 → Policies → Baseline Library → Current workspace coverage",
          "steps": [
            "Select the client workspace and open Current workspace coverage. You can also open Policy coverage from a control or a framework review page.",
            "Confirm the workspace and framework. Filter by status or search for a policy such as Session Lock.",
            "Check which devices reported success and which are still pending. Select View evidence file to inspect the original snapshot.",
            "Partial coverage and Ready for review become stale after 24 hours. Recheck the policy in Microsoft 365, then refresh this view.",
            "Switch frameworks to review mapped references in CMMC, NIST CSF 2.0, ISO 27001, SOC 2, HIPAA, PCI DSS and FTC Safeguards. Each framework requires workspace access.",
            "Expand a reference and review the remaining checks. Technical evidence leaves control decisions and scores unchanged."
          ]
        },
        {
          "id": "intune",
          "title": "Compare missing settings in a Windows deployment package",
          "route": "m365-operations/compliance",
          "path": "Microsoft 365 → Compliance Automation → Deployment package → Sync and Compare",
          "steps": [
            "Open Compliance Automation and confirm the workspace and framework. Unknown settings need a complete comparison before you can select them.",
            "In Deployment package, choose Sync and Compare. Check the new comparison time and expand the framework reference to see the remaining evidence.",
            "Select only eligible missing settings. Choose Review missing settings, check the proposed unassigned policy and review pilot assignments separately."
          ]
        },
        {
          "id": "entra",
          "title": "Review Entra and Windows compliance pilots",
          "route": "m365-operations/policies",
          "path": "Microsoft 365 → Policies → Intune policies",
          "steps": [
            "In Microsoft 365, open Policies, then Intune policies. Confirm which workspace or selected tenants the change will affect.",
            "Choose Manage Windows device compliance to compare existing antivirus rules before you prepare a pilot policy.",
            "For Conditional Access, choose Create or manage Entra access policies. Start in report-only mode and review the excluded accounts."
          ]
        },
        {
          "id": "device",
          "title": "Check device health and review a Defender scan",
          "route": "assets",
          "path": "Devices & Users → Devices → Security",
          "steps": [
            "Select the Windows device and verify its workspace, name and latest check-in. Review the saved inventory alongside the Intune report.",
            "Open Security. Compare Defender and Intune reports, including scan times, signature versions and real-time protection.",
            "For eligible Windows devices, review Run quick scan or Run full scan and confirm the exact target. Check Activity & evidence for the result. A request alone does not establish completion."
          ]
        },
        {
          "id": "history",
          "title": "Verify policy changes and deployment results",
          "route": "m365-operations/history",
          "path": "Microsoft 365 → History",
          "steps": [
            "Open History in Microsoft 365. Choose Policy runs to find changes to policies and assignments.",
            "For one workspace, open its policy runs. Find the matching policy and compare the verified result with your approved change.",
            "For a rollout, open multi-client deployment history. Check each tenant’s result and device check-ins before you retry a failed target."
          ]
        }
      ]
    },
    {
      "id": "session-lock",
      "title": "A Session Lock case from finding to evidence",
      "features": [
        {
          "id": "lock-observe",
          "title": "Session Lock — Find the policy drift",
          "route": "m365-operations/drift",
          "path": "Microsoft 365 → Policies → Baselines & drift",
          "steps": [
            "In Microsoft 365, open Policies, then Baselines and drift.",
            "Check the workspace and the last sync. This client approved a fifteen-minute lock after inactivity.",
            "The Windows policy allows thirty minutes. Choose Review fix to compare the two values.",
            "The recorded timeout is eighteen hundred seconds. The approved target is nine hundred.",
            "Select Continue to live target to check the policy in Intune."
          ]
        },
        {
          "id": "lock-approve",
          "title": "Session Lock — Approve the 15-minute timeout",
          "route": "m365-operations/policies",
          "path": "Microsoft 365 → Policies → Intune policies → Fix policy drift",
          "steps": [
            "Check the tenant, then select the matching Session Lock policy.",
            "Enter the reason and choose Prepare exact review. The policy stays unchanged during review.",
            "The proposal changes only the timeout, from thirty minutes to fifteen. Existing assignments stay in place.",
            "This example policy is unassigned. Check the scope before selecting Approve this exact change.",
            "Then select Run approved change."
          ]
        },
        {
          "id": "lock-evidence",
          "title": "Session Lock — Verify the result and save evidence",
          "route": "m365-operations/drift",
          "path": "Policy change result → Review and update control → Baselines & drift",
          "steps": [
            "The result confirms a fifteen-minute timeout. No devices were targeted.",
            "Choose Review and update control to bring the result into the assessment.",
            "Note what still needs verification. Save the evidence and open the control.",
            "For control three point one point ten, check device coverage and screen behavior before deciding the status.",
            "Return to the policy result and select Recheck this finding.",
            "The new comparison shows no remaining drift for this setting."
          ]
        }
      ]
    },
    {
      "id": "security",
      "title": "Security Operations Center",
      "features": [
        {
          "id": "soc-inbox",
          "title": "Triage and claim an incident",
          "route": "security-operations",
          "path": "Connections → Security Operations → Incident inbox",
          "steps": [
            "On the SOC v2 Overview, confirm the workspace and compare urgent cases with reporting feeds.",
            "Open Incident inbox, check the source and response timer, then claim an unassigned case.",
            "Open the case to review the affected device and choose a response playbook. Save checked steps as an internal note."
          ]
        },
        {
          "id": "soc-handoff",
          "title": "Hand off a case and publish a client update",
          "route": "security-operations",
          "path": "Security Operations → Incident inbox → Open case",
          "steps": [
            "Open a case you own. Select Hand off, describe what remains and choose the next operator.",
            "The recipient opens My handoffs and selects Accept handoff to take ownership.",
            "Select Draft client update, review the wording and save the customer update. Check its visibility in the timeline."
          ]
        },
        {
          "id": "soc-coverage",
          "title": "Set up monitoring and verify coverage",
          "route": "security-operations",
          "path": "Security Operations → Monitoring coverage",
          "steps": [
            "If no feeds are active, administrators can select Open coverage from Quick-start on Overview.",
            "Choose a connected source, enable collection and check the latest receipt against the expected interval.",
            "Review paging and webhook settings. Keep any approved suppression specific to a source and set an expiration."
          ]
        },
        {
          "id": "soc-actions",
          "title": "Review Sentinel comments and closures",
          "route": "security-operations",
          "path": "Security Operations → Incident inbox → Open case → Microsoft Sentinel incident",
          "steps": [
            "Open a case from an enabled native Sentinel feed. Choose whether to review a comment or closure.",
            "Check the incident number and status in Actions. For a closure, select a classification and explain the outcome.",
            "Submit the plan. A different administrator must approve a closure before execution. Verify the result in Sentinel."
          ]
        },
        {
          "id": "soc-reports",
          "title": "Report on incidents and preserve evidence",
          "route": "security-operations",
          "path": "Security Operations → Reports & evidence",
          "steps": [
            "In Reports & evidence, run a monthly report and review operational cases separately from exercises before downloading the executive PDF.",
            "Check the published responsibility matrix and retention period. An administrator can place a case on legal hold.",
            "Open a case to download its internal timeline or preview an evidence draft. Review included updates before saving."
          ]
        },
        {
          "id": "soc-portfolio",
          "title": "Prioritize cases in the managed client queue",
          "route": "security-operations",
          "path": "Security Operations → Managed client queue",
          "steps": [
            "Open Managed client queue from the provider workspace and search for an assigned client.",
            "Select Urgent only for unacknowledged high or critical cases. Late feeds highlights missed reporting intervals.",
            "Confirm the client before opening its overview. Check the response plan in Monitoring coverage and save an internal case note."
          ]
        }
      ]
    },
    {
      "id": "integrations",
      "title": "Integrations and source health",
      "features": [
        {
          "id": "connection-health",
          "title": "Check connector health, scope and sync history",
          "route": "integrations",
          "path": "Integrations → Connected / Available",
          "steps": [
            "Select the workspace and open Integrations. Use Connected or Available to find the source and read its last successful collection.",
            "Test the saved connection and inspect permission errors, expired authorization, partial pages and stale data. Verify that the external tenant or customer matches the workspace.",
            "Re-sync the source, then inspect Items to Review and its evidence export."
          ]
        },
        {
          "id": "google",
          "title": "Review Google Workspace posture",
          "route": "integrations",
          "path": "Integrations → Google Workspace",
          "steps": [
            "Open the Google Workspace setup guide and review the delegated access it requires. Connect the intended organization and verify the customer and connection details.",
            "Sync and review the findings with the collection time and scope. Export the findings or retain the specific observations needed by the control reviewer."
          ]
        },
        {
          "id": "rmm",
          "title": "Review NinjaOne device and patch evidence",
          "route": "integrations",
          "path": "Integrations → NinjaOne",
          "steps": [
            "Configure the authorized NinjaOne connection and confirm the external organization mapped to this workspace. Collect inventory and patch observations.",
            "Inspect representative devices, reporting dates and missing coverage. Link a reviewed observation to the appropriate control and follow up on devices that did not report."
          ]
        },
        {
          "id": "syncro",
          "title": "Trace Syncro device findings into tickets",
          "route": "integrations",
          "path": "Integrations → Syncro",
          "steps": [
            "Test the dedicated token and choose exactly one customer. Review devices, inventory, patches, local administrators and encryption observations.",
            "Choose read-only or two-way ticket access. Link or create a ticket for a device, finding or POA&M. Review routing, priority and due date.",
            "Refresh the ticket or inspect scheduled sync. After closure, recheck the underlying observation before completing the control review."
          ]
        },
        {
          "id": "training",
          "title": "Map KnowBe4 training to controls",
          "route": "integrations",
          "path": "Integrations → Security Awareness Training → KnowBe4",
          "steps": [
            "Verify the KnowBe4 account, group and campaign before syncing enrollments. Inspect the course audience and completion dates.",
            "Choose the controls the course content supports and explain the mapping. Send the observation to Items to Review and retain the supporting course information."
          ]
        },
        {
          "id": "wazuh",
          "title": "Review Wazuh endpoint configuration checks",
          "route": "integrations",
          "path": "Integrations → Wazuh",
          "steps": [
            "Open Wazuh and confirm your workspace management role and connection. Map an agent and a configuration check to a known asset and control.",
            "Review passing, failing, stale and missing results in the control’s evidence. If work is needed, link a POA&M or supported ticket. Compare the next scan with the original observation."
          ]
        },
        {
          "id": "nessus",
          "title": "Verify Nessus remediation with a rescan",
          "route": "integrations",
          "path": "Integrations → Tenable Nessus",
          "steps": [
            "Select Review device findings. Choose the affected device and finding, then review the original scan timing and coverage.",
            "Link or create an Autotask ticket where configured. After the fix, compare a later completed scan for the same device. Record the evidence of clearance or leave the review pending if the rescan lacks coverage."
          ]
        },
        {
          "id": "backups",
          "title": "Review backup coverage with Veeam and AvePoint",
          "route": "integrations",
          "path": "Integrations → Veeam / AvePoint Backup",
          "steps": [
            "In Veeam, map one company and identify the assets that require backup. Compare expected intervals with the most recent restore points.",
            "In AvePoint, open the backup status and inspect the protected workloads and job results. Follow up on missing assets or failed jobs.",
            "Keep the evidence from a restore test with the relevant control when you need to demonstrate recoverability."
          ]
        },
        {
          "id": "halo-jira",
          "title": "Review Halo PSA and Jira tickets",
          "route": "integrations",
          "path": "Integrations → Halo PSA / Jira",
          "steps": [
            "Select the service desk connection for the correct workspace. Verify its site, customer or project scope in the setup guide before collecting tickets.",
            "Open the ticket list and check status, timestamps and supporting notes against the operational issue. Review any incident-response mappings and retain the relevant ticket evidence."
          ]
        },
        {
          "id": "autotask",
          "title": "Manage two-way Autotask ticket work",
          "route": "integrations",
          "path": "Integrations → Autotask PSA",
          "steps": [
            "Map one Autotask company. Choose read access for ticket evidence or authorize two-way ticket changes. Check the routing and closed statuses.",
            "From a finding or POA&M, link an existing ticket or review a new one. Set the owner and due date, then review changes and internal notes.",
            "Check the next sync for closure or reopening and independently verify the original finding."
          ]
        },
        {
          "id": "connectwise",
          "title": "Link ConnectWise service board tickets",
          "route": "integrations",
          "path": "Integrations → ConnectWise PSA",
          "steps": [
            "Select the cloud region, one customer company and the correct service board. Test read access before enabling creation.",
            "Link an existing service ticket to a POA&M or review the proposed ticket details before creating one. Refresh its status and retain the source reference for the workspace reviewer."
          ]
        },
        {
          "id": "huntress",
          "title": "Review Huntress incidents and supported actions",
          "route": "integrations",
          "path": "Integrations → Huntress",
          "steps": [
            "Confirm the mapped Huntress organization and inspect a collected incident. Check the affected asset, source incident identifier and timestamps.",
            "Review the actions available for this connection and their proposed effects before submitting a write. Use Open a SOC case for a reviewed incident and retain its source link for the analyst."
          ]
        },
        {
          "id": "sentinel",
          "title": "Connect Sentinel and review actions",
          "route": "integrations",
          "path": "Integrations → Microsoft Sentinel → Manage Sentinel",
          "steps": [
            "Confirm the cloud, subscription and Log Analytics workspace. Check the reader connection and the last successful collection for each expected source.",
            "Review the source coverage before enabling scheduled reads. A writer has separately scoped credentials and approved action categories.",
            "In Actions, inspect the exact proposed change and approval state. Verify the Microsoft result and collection history after execution."
          ]
        },
        {
          "id": "aws-duo",
          "title": "Review AWS findings and Duo MFA",
          "route": "integrations",
          "path": "Integrations → AWS Security Hub / Cisco Duo",
          "steps": [
            "For AWS Security Hub, confirm the account and region in scope, run the read, and review individual findings and resource identifiers.",
            "For Cisco Duo, inspect the linked account, users and authentication methods, and check the coverage and enrollment gaps. Review the matching control and supporting evidence before deciding its status."
          ]
        },
        {
          "id": "edr",
          "title": "Deploy the signed Windows agent and review fleet health",
          "route": "assets",
          "path": "Devices & Users → Agent fleet & offline import",
          "steps": [
            "Under Devices & Users → Agent fleet & offline import, confirm the client workspace. Verify the release and publisher before selecting the Windows installer or Intune package.",
            "Use workspace-specific enrollment. Protect enrollment tokens and revoke them when done. For disconnected devices, select a verified offline JSON bundle and choose Import bundle.",
            "Back in the fleet, select Stale or Offline. Check the last report time before following up on a missing device."
          ]
        }
      ]
    },
    {
      "id": "reports",
      "title": "Reports, audit and external delivery",
      "features": [
        {
          "id": "executive",
          "title": "Prepare executive and gap reports",
          "route": "reports/executive-summary",
          "path": "Reports → Executive Summary / Gap Assessment",
          "steps": [
            "Check client branding on the exported cover. Open Reports → Executive Summary and select Preview Report for a one-page leadership view.",
            "Check the organization, report date, score, open POA&Ms and timeline. Use Download PDF to share the leadership view.",
            "For remediation detail, open Gap Assessment. Choose Executive summary, Assessed gaps only, or Full 110 controls before selecting Export PDF."
          ]
        },
        {
          "id": "ssp",
          "title": "Review and export the System Security Plan",
          "route": "reports/ssp",
          "path": "Reports → System Security Plan",
          "steps": [
            "Open the SSP and check the organization profile, system boundary, responsibilities and control narratives. Review the readiness checks and resolve or document missing information.",
            "Inspect the draft preview section by section. Export the reviewed plan and retain the version and date used for the assessment."
          ]
        },
        {
          "id": "compare-ssp",
          "title": "Compare an SSP with the connected tenant",
          "route": "reports/ssp",
          "path": "Reports → System Security Plan → Compare with tenant",
          "steps": [
            "Select an SSP PDF or Word document in the intended workspace. The comparison reads it in the browser. Choose Compare with tenant after the file is ready.",
            "Review matches, differences and items that need a person. Follow the cited page or paragraph and compare the explicit claim with the named Microsoft setting.",
            "Document a follow-up for unverifiable claims and review the SSP text before editing it."
          ]
        },
        {
          "id": "poam-export",
          "title": "Export and reconcile the POA&M register",
          "route": "reports/poam-export",
          "path": "Reports → POA&M Export",
          "steps": [
            "Verify the workspace and check the open items, milestones, dates and completion status. Open the POA&M export and inspect its summary.",
            "Generate the requested spreadsheet and compare a sample row with the underlying record. Account for closed items and filters when totals differ."
          ]
        },
        {
          "id": "binder",
          "title": "Assemble the offline assessment binder",
          "route": "reports",
          "path": "Reports → C3PAO Binder",
          "steps": [
            "Before generating the binder, review the approved SSP, boundary, control assessments, POA&Ms and relevant evidence. Open the C3PAO Binder tool and check its scope.",
            "Download the ZIP, inspect the section folders and manifest, and open representative files. Store the reviewed version according to the client’s evidence-handling rules."
          ]
        },
        {
          "id": "trust",
          "title": "Publish and manage the Trust Center",
          "route": "reports",
          "path": "Reports → External sharing → Open Trust Center",
          "steps": [
            "Open Trust Center and review the readiness summary and materials intended for external readers. Confirm the client and preview the public-facing content.",
            "Review access requests and the sharing terms before granting access. Check the published view and revisit access when the engagement changes."
          ]
        },
        {
          "id": "rfp",
          "title": "Draft and verify questionnaire responses",
          "route": "reports",
          "path": "Reports → Security questionnaires → Open RFP Responder",
          "steps": [
            "Open RFP Responder and load the questionnaire in a supported format. Generate draft responses from the selected workspace’s SSP and reviewed context.",
            "Read the source and scope behind each answer, correct unsupported claims, and mark questions that need an owner. Export the reviewed response set for delivery."
          ]
        }
      ]
    },
    {
      "id": "partners",
      "title": "Client management, billing and administration",
      "features": [
        {
          "id": "portfolio",
          "title": "Manage client lifecycle and handoff",
          "route": "dashboard",
          "path": "Client Portfolio → Review handoff",
          "steps": [
            "Open the provider portfolio and choose the client by name. Use deployment, active and archived views to locate the engagement.",
            "Select Review handoff and verify ownership, management access, workspace coverage and the saved responsibility template. Preview a managed engagement or one-time handoff before arranging a transfer."
          ]
        },
        {
          "id": "team",
          "title": "Invite members and scope access",
          "route": "team",
          "path": "Team → Manage Account Team / Invite Member",
          "steps": [
            "Choose the correct account or client workspace, then review existing members and pending invitations. Invite the intended work email and select the minimum role needed.",
            "For provider staff, review all-client, selected-client or provider-only scope as applicable. Check the member’s resulting workspace access and revisit permissions at offboarding."
          ]
        },
        {
          "id": "brand",
          "title": "Set branding and review report headers",
          "route": "team",
          "path": "Team → White-Label Branding",
          "steps": [
            "In the client’s Team area, open its branding settings and review the current workspace name and logo. Apply the approved artwork for that organization.",
            "Check Report Header Preview and preview a generated report. Verify that the branding belongs to the intended client before sharing any deliverable."
          ]
        },
        {
          "id": "billing",
          "title": "Review workspace charges and annual savings",
          "route": "team",
          "path": "My Account → Review annual billing",
          "steps": [
            "Review the workspace prepayment in the monthly purchase preview. Check the amount due today, the credit on the next invoice and the full monthly rate after that.",
            "Eligible monthly subscribers can open My Account to compare twelve monthly payments with the annual price across all their current workspaces.",
            "Select Review annual billing. Annual savings, unused monthly time, and any prepaid workspace credit appear separately. Check the amount due today.",
            "Choose Keep monthly to leave billing unchanged, or confirm to switch today. Switching does not restart an existing first-year discount."
          ]
        },
        {
          "id": "activity",
          "title": "Inspect and export the activity log",
          "route": "activity",
          "path": "Activity → Filters / Export CSV",
          "steps": [
            "Filter activity by date, actor and action to investigate a specific workspace change. Open the related control, record or work item and compare the timestamp and outcome.",
            "Export the filtered log when a reviewer needs a record of the change. Retain the client, period and filter criteria with the export."
          ]
        },
        {
          "id": "workspace-admin",
          "title": "Manage workspace data and lifecycle",
          "route": "team",
          "path": "Team → Workspace administration",
          "steps": [
            "Confirm the organization, owner and lifecycle state. For an available migration, inspect the proposed mapping, preview the exact changes and retain an export before approval.",
            "For a workspace reset or removal, read the affected records, dependencies and confirmation text. Check for the correct client and review retained evidence before any irreversible action."
          ]
        },
        {
          "id": "admin",
          "note": "In Admin, expand Interactive demo to review visits and actions. Filter by Public website or In-app Help and choose a period. For a client sync, open Workspaces, select the workspace and choose Microsoft sync to review service results.",
          "title": "Check a billing owner and review custom pricing",
          "route": "admin",
          "path": "Admin → Account Directory → Custom Pricing",
          "steps": [
            "Platform administrators can open Account Directory and select an account. Check the billing owner, role, and workspace before making changes.",
            "In Account Directory → Users, start with Current users or choose Archived or All users. Search by email and export just the matching rows with Export Users CSV. Use Accounts → Organize to archive or restore an account without changing access or billing.",
            "For an eligible direct account, select Custom Pricing. Verify the owner’s email before entering an approved first-year offer.",
            "Enter the approved monthly rate and check the annual equivalent. The first-year offer applies to the first framework in the primary workspace. Additional client workspaces keep their regular rates.",
            "Review the regular rate and any additional workspace charges. Saving makes the offer available at checkout without starting paid service."
          ]
        },
        {
          "id": "finance",
          "title": "Reconcile revenue, subscriptions and provisioning",
          "route": "admin",
          "path": "Admin → Revenue and workspace purchases",
          "steps": [
            "In the operator’s revenue view, inspect the reporting period, recurring revenue and any unresolved billing issues. Open the purchase or invoice record behind an amount.",
            "Compare paid capacity with assigned workspaces and inspect partner provisioning or settlement where applicable. Verify the result for the selected account before recording a correction."
          ]
        }
      ]
    },
    {
      "id": "advanced",
      "title": "Assessment and operational tools",
      "features": [
        {
          "id": "bulk",
          "title": "Filter, bulk edit and revisit control results",
          "route": "controls",
          "path": "Controls → Filters / Bulk Edit",
          "steps": [
            "Filter controls by family, status or responsibility to build a review set. Expand a family and inspect a sample before selecting rows.",
            "In Bulk Edit, review the selected identifiers and intended change. Apply only the reviewed set. Clear filters and reopen individual controls to verify their saved results."
          ]
        },
        {
          "id": "provenance",
          "title": "Trace evidence, notes and responsibility history",
          "route": "controls",
          "path": "Controls → Open control → Evidence and history",
          "steps": [
            "Open the control and inspect the evidence links, dates and source of each observation. Compare the operating period with the objective under review.",
            "Review the evidence timeline and provenance where available. Check whether a responsibility came from a company default, a client-specific decision, or the objective-level matrix before revising it."
          ]
        },
        {
          "id": "identity-review",
          "title": "Review users, MFA and access changes",
          "route": "m365-operations/overview/readiness",
          "path": "Microsoft 365 → Overview → Results",
          "steps": [
            "Open Results and review Identity Governance. If consent is missing, resolve that first so you can evaluate access.",
            "In Devices and Users, find the person under Users. Confirm their sign-in address, then choose Review authentication to check their methods.",
            "For a departing employee, choose Offboard user to review the proposed action. Recheck access afterward and retain the result."
          ]
        },
        {
          "id": "ms-assets",
          "title": "Reconcile Microsoft users, devices and asset records",
          "route": "assets",
          "path": "Devices & Users → Asset inventory tools → Synced Users & Asset Mappings",
          "steps": [
            "In Devices & Users, expand Asset inventory tools. Under Synced Users & Asset Mappings, compare the counts for mapped and unmatched devices.",
            "Check each hostname against the assigned person and source. Look for unmatched devices and investigate duplicate names.",
            "After verifying the assignment, choose the correct directory user and save that row. Refresh the list to confirm the match."
          ]
        },
        {
          "id": "entra-pilots",
          "title": "Preview Conditional Access impact and exclusions",
          "route": "m365-operations/policies",
          "path": "Microsoft 365 → Policies → Intune policies → Create or manage Entra access policies",
          "steps": [
            "Confirm the tenant and choose a small pilot security group. Here we’re testing a requirement for multifactor authentication.",
            "Select a separate group for emergency access. Confirm its members before you choose Review policy.",
            "Verify group sizes, exclusions, and report-only mode. After the pilot begins, review its sign-in impact before considering enforcement."
          ]
        },
        {
          "id": "rollout",
          "title": "Stage reusable policies across multiple tenants",
          "route": "m365-operations/policies",
          "path": "Microsoft 365 → Policies → Intune policies → Deployment review",
          "steps": [
            "Choose an approved template and the target client workspaces. Compare the target tenant, pilot group, current settings and exclusions for each customer.",
            "Review conflicts and missing permissions individually. Approve the reviewed targets, then open each tenant’s run result and device reporting before progressing to another group."
          ]
        },
        {
          "id": "followthrough",
          "title": "Take a Microsoft finding through to verified evidence",
          "route": "m365-operations/history",
          "path": "Microsoft 365 → History → Policy result",
          "steps": [
            "From the finding, read the setting and control expectation. Verify that the selected policy and device or group fall within the assessment boundary.",
            "Review the correction, run the approved change and recheck the same setting. Save the before-and-after result to the control. Keep unresolved assignments, device results or other objectives visible to the reviewer."
          ]
        },
        {
          "id": "integrity",
          "title": "Review tasks, exceptions and closure evidence",
          "route": "tasks",
          "path": "My Work → POA&Ms / Evidence Requests",
          "steps": [
            "Choose the POA&M or evidence-request queue and open a single record. Check its owner, dates, linked controls and outstanding dependencies.",
            "For closure, inspect the new evidence and the reviewer’s decision. For a time-limited exception, verify the rationale, approval and next review date. Use the activity record to follow up."
          ]
        },
        {
          "id": "notifications",
          "title": "Set account preferences and email notifications",
          "route": "team",
          "path": "Account settings → Notifications",
          "steps": [
            "Open your account settings and review the identity and workspace currently selected. Locate the notification preferences available to your account.",
            "Choose the notifications you need and save them. Review each workspace’s assigned work separately so a notification preference never substitutes for ownership or follow-up."
          ]
        },
        {
          "id": "entitlements",
          "title": "Resolve workspace access and framework availability",
          "route": "frameworks",
          "path": "Frameworks → Program access",
          "steps": [
            "If a program is unavailable, check the selected organization, role, subscription owner and framework coverage. A workspace invitation alone may not include the program.",
            "Ask an authorized owner to review the available subscription change or existing entitlement. Return to Frameworks and verify access in the same workspace after provisioning."
          ]
        },
        {
          "id": "native-onboarding",
          "title": "Enrolled workspaces: kickoff, tracker setup and migration",
          "route": "team",
          "path": "Team → Workspace administration",
          "steps": [
            "In an enrolled workspace, review the approved kickoff scope, responsibilities and selected sources. Use the enabled setup or migration preview to inspect mappings and counts.",
            "Review the exact version and dependencies before approval. Verify imported records and link evidence locally. Reusable definitions and templates need fresh assignments and evidence in the receiving workspace."
          ]
        },
        {
          "id": "relay",
          "title": "Manage incident relays, paging and service responsibilities",
          "route": "security-operations",
          "path": "Security Operations → Monitoring coverage / Reports & evidence",
          "steps": [
            "Bind each incident or heartbeat relay to the intended workspace and source. Validate the source identifier and inspect the resulting heartbeat.",
            "In the duty and escalation plan, review who acknowledges and who follows up. A paging test needs an approved destination and a responder.",
            "Publish the reviewed responsibility matrix and record which services, hours and source boundaries it covers."
          ]
        },
        {
          "id": "firewall",
          "title": "Review firewall and boundary evidence",
          "route": "integrations",
          "path": "Integrations → Network and endpoint evidence",
          "steps": [
            "For a supported firewall source, confirm the configured device and workspace boundary. Read the returned configuration or event scope, timestamp and source coverage.",
            "Compare the finding with the diagram and named trust boundary. Record missing coverage or a remediation task, then retain the reviewed evidence with the relevant control."
          ]
        }
      ]
    },
    {
      "id": "program-nist-csf-2-0",
      "title": "NIST CSF 2.0 in detail",
      "features": [
        {
          "id": "nist-csf-2-0-dashboard",
          "title": "Dashboard",
          "route": "frameworks/nist-csf-2.0/dashboard",
          "path": "Frameworks → NIST CSF 2.0 → Dashboard",
          "steps": [
            "Open the framework dashboard from the workspace. Read the scope, next actions, pending reviews and records behind the totals.",
            "Select one outstanding item and verify its owner and due date. Return to the dashboard after saving the work to confirm that the same program reflects it."
          ]
        },
        {
          "id": "nist-csf-2-0-profile",
          "title": "Current / target profile",
          "route": "frameworks/nist-csf-2.0/profile",
          "path": "Frameworks → NIST CSF 2.0 → Current / target profile",
          "steps": [
            "Open Current / target profile and choose a CSF function and outcome. Record what the organization does today and the target state it wants to reach.",
            "Link supporting evidence and related risks. Use the target gap and its owner to plan a specific improvement."
          ]
        },
        {
          "id": "nist-csf-2-0-getting-started",
          "title": "Guided setup",
          "route": "frameworks/nist-csf-2.0/getting_started",
          "path": "Frameworks → NIST CSF 2.0 → Guided setup",
          "steps": [
            "Open Guided setup and review the steps still outstanding for this program. Start with the workspace scope and the accountable owner.",
            "Follow the next available setup action, save its record and return to guided setup to see which work is still required."
          ]
        },
        {
          "id": "nist-csf-2-0-connections",
          "title": "Risks & linked actions",
          "route": "frameworks/nist-csf-2.0/connections",
          "path": "Frameworks → NIST CSF 2.0 → Risks & linked actions",
          "steps": [
            "Open Risks & linked actions. Select a risk and inspect its related outcomes, safeguards and actions.",
            "Add or review the relationship from the underlying record. Follow the link back to the related outcome and confirm that the work addresses the same gap."
          ]
        },
        {
          "id": "nist-csf-2-0-quarterly",
          "title": "Quarterly client review",
          "route": "frameworks/nist-csf-2.0/quarterly",
          "path": "Frameworks → NIST CSF 2.0 → Quarterly client review",
          "steps": [
            "Choose the activity period in Quarterly client review. Review the opening and closing baselines alongside current risks and planned work.",
            "Document the decisions, responsible people and follow-up dates. Keep the selected period with the review so the next quarter can be compared consistently."
          ]
        },
        {
          "id": "nist-csf-2-0-roadmap",
          "title": "Target roadmap",
          "route": "frameworks/nist-csf-2.0/roadmap",
          "path": "Frameworks → NIST CSF 2.0 → Target roadmap",
          "steps": [
            "In Target roadmap, review the gaps between current and target outcomes. Inspect the actions, owners and timing associated with the highest-priority improvements.",
            "Resolve unowned or unscheduled work and confirm that each milestone advances a specific target outcome."
          ]
        },
        {
          "id": "nist-csf-2-0-continuous",
          "title": "Continuous review",
          "route": "frameworks/nist-csf-2.0/continuous",
          "path": "Frameworks → NIST CSF 2.0 → Continuous review",
          "steps": [
            "Open Continuous review and inspect the triggers that call for reassessment. Compare the new signal with the previously reviewed outcome.",
            "Record the follow-up or revised assessment, link the evidence and revisit the queue to check outstanding triggers."
          ]
        },
        {
          "id": "nist-csf-2-0-templates",
          "title": "Partner templates",
          "route": "frameworks/nist-csf-2.0/templates",
          "path": "Frameworks → NIST CSF 2.0 → Partner templates",
          "steps": [
            "In Partner templates, review the template definitions for the selected client and identify the parts that apply.",
            "Review the proposed work before reuse. Check the new local assignments, due dates, and supporting evidence against the receiving workspace."
          ]
        },
        {
          "id": "nist-csf-2-0-delivery",
          "title": "Client delivery",
          "route": "frameworks/nist-csf-2.0/delivery",
          "path": "Frameworks → NIST CSF 2.0 → Client delivery",
          "steps": [
            "Open Client delivery for the program under review. Check the intended client, review period, outstanding decisions and supporting records.",
            "Preview the delivery material before sharing and retain the agreed actions and owners for the next client review."
          ]
        },
        {
          "id": "nist-csf-2-0-executive",
          "title": "Executive review",
          "route": "frameworks/nist-csf-2.0/executive",
          "path": "Frameworks → NIST CSF 2.0 → Executive review",
          "steps": [
            "Open Executive review. Choose the relevant baseline or reporting period and compare the changes in outcomes, risks and improvement work.",
            "Trace a material change to a saved record before using it in a leadership decision. Record the decision and follow-up owner."
          ]
        },
        {
          "id": "nist-csf-2-0-tier",
          "title": "Tier self-assessment",
          "route": "frameworks/nist-csf-2.0/tier",
          "path": "Frameworks → NIST CSF 2.0 → Tier self-assessment",
          "steps": [
            "Open Tier self-assessment and select the practices that describe how the organization manages risk. Explain the basis for the selected tier with operating examples.",
            "Review the rationale with the program owner and revisit it when risk governance or execution changes."
          ]
        },
        {
          "id": "nist-csf-2-0-risk",
          "title": "Risks & treatment",
          "route": "frameworks/nist-csf-2.0/risk",
          "path": "Frameworks → NIST CSF 2.0 → Risks & treatment",
          "steps": [
            "Open Risks & treatment and describe one risk in terms of a scoped asset or service, a threat and its consequence. Record the owner and assess likelihood and impact using the program’s method.",
            "Select the treatment, link actions and evidence, and review the residual position after the work is complete."
          ]
        },
        {
          "id": "nist-csf-2-0-safeguard",
          "title": "Safeguard register",
          "route": "frameworks/nist-csf-2.0/safeguard",
          "path": "Frameworks → NIST CSF 2.0 → Safeguard register",
          "steps": [
            "Open Safeguard register and identify the measure that addresses a risk. Record its scope, owner, related risk and how the team checks that it operates.",
            "Link current evidence, then review any gaps or changes with the risk owner."
          ]
        },
        {
          "id": "nist-csf-2-0-policy",
          "title": "Policies & procedures",
          "route": "frameworks/nist-csf-2.0/policy",
          "path": "Frameworks → NIST CSF 2.0 → Policies & procedures",
          "steps": [
            "In Policies & procedures, find the policy or procedure that supports this program. Review its owner, version, operating scope and due date.",
            "Record the proposed update and supporting evidence. Submit the saved revision for review and verify the approved version before client delivery."
          ]
        },
        {
          "id": "nist-csf-2-0-work",
          "title": "Work schedule",
          "route": "frameworks/nist-csf-2.0/work",
          "path": "Frameworks → NIST CSF 2.0 → Work schedule",
          "steps": [
            "Open Work schedule to see assigned, upcoming and overdue activities. Follow an item to its source record and inspect the owner and due date.",
            "Update the underlying work and revisit the schedule to verify the expected change."
          ]
        },
        {
          "id": "nist-csf-2-0-action",
          "title": "All actions",
          "route": "frameworks/nist-csf-2.0/action",
          "path": "Frameworks → NIST CSF 2.0 → All actions",
          "steps": [
            "In All actions, create or open a specific improvement. Describe the deliverable, accountable person, due date, and the record that originated the work.",
            "Link completion evidence and verify the outcome before marking the action finished."
          ]
        },
        {
          "id": "nist-csf-2-0-evidence",
          "title": "Evidence",
          "route": "frameworks/nist-csf-2.0/evidence",
          "path": "Frameworks → NIST CSF 2.0 → Evidence",
          "steps": [
            "Open Evidence in the active framework. Review the selected workspace’s evidence and link the supporting file to the specific program record.",
            "Confirm the period, source and scope before submitting the record for review. Reopen it to verify the evidence link was retained."
          ]
        },
        {
          "id": "nist-csf-2-0-audit",
          "title": "Internal audits",
          "route": "frameworks/nist-csf-2.0/audit",
          "path": "Frameworks → NIST CSF 2.0 → Internal audits",
          "steps": [
            "In Internal audits, define the scope, auditor, objectives and evidence to examine. Record what was sampled and the findings obtained.",
            "Assign any corrective action and verify the follow-up evidence at closure."
          ]
        },
        {
          "id": "nist-csf-2-0-management-review",
          "title": "Management reviews",
          "route": "frameworks/nist-csf-2.0/management_review",
          "path": "Frameworks → NIST CSF 2.0 → Management reviews",
          "steps": [
            "Open Management reviews to plan or document a leadership review. Record the date, inputs, decisions and those accountable for follow-up.",
            "Link supporting reports and create an action for each open decision. Review those actions at the next meeting."
          ]
        },
        {
          "id": "nist-csf-2-0-policy-review",
          "title": "Policy reviews",
          "route": "frameworks/nist-csf-2.0/policy_review",
          "path": "Frameworks → NIST CSF 2.0 → Policy reviews",
          "steps": [
            "Open Policy reviews and select the policy due for review. Compare the approved text with current practice and any recent change.",
            "Record the reviewer’s decision, follow-up actions and next review date, then retain the approved version."
          ]
        },
        {
          "id": "nist-csf-2-0-reports",
          "title": "Reports",
          "route": "frameworks/nist-csf-2.0/reports",
          "path": "Frameworks → NIST CSF 2.0 → Reports",
          "steps": [
            "Open Reports within the selected framework. Choose the output that addresses the stakeholder’s question and review its scope, dates and saved records.",
            "Trace a sample figure or finding to the underlying record. Preview the export before delivering it."
          ]
        },
        {
          "id": "nist-csf-2-0-review",
          "title": "Awaiting approval",
          "route": "frameworks/nist-csf-2.0/review",
          "path": "Frameworks → NIST CSF 2.0 → Awaiting approval",
          "steps": [
            "Open Awaiting approval and choose a submitted record. Compare the exact saved revision with the linked evidence and outstanding questions.",
            "Use the review decision available to your role. Return to the queue and review history to verify the result and who made it."
          ]
        },
        {
          "id": "nist-csf-2-0-history",
          "title": "Review history",
          "route": "frameworks/nist-csf-2.0/history",
          "path": "Frameworks → NIST CSF 2.0 → Review history",
          "steps": [
            "Open Review history and locate the record and revision under discussion. Read its recorded decision, reviewer and date.",
            "Compare that revision with the current record before describing it as approved. Retain the history reference with the deliverable."
          ]
        },
        {
          "id": "nist-csf-2-0-program",
          "title": "Program scope",
          "route": "frameworks/nist-csf-2.0/program",
          "path": "Frameworks → NIST CSF 2.0 → Program scope",
          "steps": [
            "Open Program scope and review the program owner, boundaries, objectives and review period. Describe the systems, services and providers that belong in the review.",
            "Save the draft and inspect its revision. Use this scope when you evaluate records, assign work and choose evidence."
          ]
        },
        {
          "id": "nist-csf-2-0-help",
          "title": "Framework help",
          "route": "frameworks/nist-csf-2.0/help",
          "path": "Frameworks → NIST CSF 2.0 → Framework help",
          "steps": [
            "Open Framework help inside the active program. Find the workflow that matches the decision in front of you and read its guidance and scope notes.",
            "Return to the record, apply the guidance to your own environment and retain the basis for your decision."
          ]
        }
      ]
    },
    {
      "id": "program-iso-27001-2022",
      "title": "ISO 27001 in detail",
      "features": [
        {
          "id": "iso-27001-2022-dashboard",
          "title": "Dashboard",
          "route": "frameworks/iso-27001-2022/dashboard",
          "path": "Frameworks → ISO 27001 → Dashboard",
          "steps": [
            "Open the framework dashboard from the workspace. Read the scope, next actions, pending reviews and records behind the totals.",
            "Select one outstanding item and verify its owner and due date. Return to the dashboard after saving the work to confirm that the same program reflects it."
          ]
        },
        {
          "id": "iso-27001-2022-requirement",
          "title": "Program practices",
          "route": "frameworks/iso-27001-2022/requirement",
          "path": "Frameworks → ISO 27001 → Program practices",
          "steps": [
            "Open Program practices and select an original ISMS practice. Record how it is implemented, which systems it covers and who owns it.",
            "Attach operating evidence and document remaining work. Verify any formal ISO references against the organization’s licensed standard."
          ]
        },
        {
          "id": "iso-27001-2022-soa",
          "title": "Applicability register",
          "route": "frameworks/iso-27001-2022/soa",
          "path": "Frameworks → ISO 27001 → Applicability register",
          "steps": [
            "Open the Applicability register and choose a practice. Record whether it applies, the justification, the implementation status and related evidence.",
            "Review exclusions against the stated scope and risk treatment. Save the decision and retain the revision reviewed by management."
          ]
        },
        {
          "id": "iso-27001-2022-iso-reference",
          "title": "Reference & applicability register",
          "route": "frameworks/iso-27001-2022/iso_reference",
          "path": "Frameworks → ISO 27001 → Reference & applicability register",
          "steps": [
            "Open the reference and applicability register. Link a relevant source reference to the organization’s scoped decision, rationale and evidence.",
            "Review applicability separately from implementation. Recheck the reference when a licensed source or boundary changes."
          ]
        },
        {
          "id": "iso-27001-2022-iso-method",
          "title": "Risk methodology",
          "route": "frameworks/iso-27001-2022/iso_method",
          "path": "Frameworks → ISO 27001 → Risk methodology",
          "steps": [
            "Open Risk methodology and document the scales, assessment criteria and acceptance rules used by the program.",
            "Review the method with the accountable owner and use the approved version when assessing individual risks or comparing reviews."
          ]
        },
        {
          "id": "iso-27001-2022-iso-objective",
          "title": "Objectives & measurements",
          "route": "frameworks/iso-27001-2022/iso_objective",
          "path": "Frameworks → ISO 27001 → Objectives & measurements",
          "steps": [
            "In Objectives & measurements, define a measurable security objective, its owner, target, data source and review cadence.",
            "Record the observed result and date. Investigate missed targets and link improvement actions before the next measurement."
          ]
        },
        {
          "id": "iso-27001-2022-iso-obligation",
          "title": "Obligations & interested parties",
          "route": "frameworks/iso-27001-2022/iso_obligation",
          "path": "Frameworks → ISO 27001 → Obligations & interested parties",
          "steps": [
            "In Obligations & interested parties, identify a relevant stakeholder and the obligation that applies to the program. Record the source, owner and applicability rationale.",
            "Review how the obligation is addressed and link evidence or follow-up work."
          ]
        },
        {
          "id": "iso-27001-2022-iso-competence",
          "title": "Competence & awareness",
          "route": "frameworks/iso-27001-2022/iso_competence",
          "path": "Frameworks → ISO 27001 → Competence & awareness",
          "steps": [
            "In Competence & awareness, identify the role, required competence and evidence of training or experience.",
            "Document an identified gap and its action. Review completion and effectiveness before closing the record."
          ]
        },
        {
          "id": "iso-27001-2022-iso-supplier",
          "title": "Supplier oversight",
          "route": "frameworks/iso-27001-2022/iso_supplier",
          "path": "Frameworks → ISO 27001 → Supplier oversight",
          "steps": [
            "Open Supplier oversight and identify the supplier, service, boundary and accountable owner. Record the security obligations and the evidence reviewed.",
            "Track unresolved findings and review dates. Reassess when the supplier’s service or risk changes."
          ]
        },
        {
          "id": "iso-27001-2022-iso-audit-plan",
          "title": "Audit programme",
          "route": "frameworks/iso-27001-2022/iso_audit_plan",
          "path": "Frameworks → ISO 27001 → Audit programme",
          "steps": [
            "Open Audit programme and plan the audits required over the review period. Define scope, frequency, responsibilities and the basis for prioritization.",
            "Link the completed audits and track open findings back to the programme."
          ]
        },
        {
          "id": "iso-27001-2022-iso-finding",
          "title": "Findings & follow-up",
          "route": "frameworks/iso-27001-2022/iso_finding",
          "path": "Frameworks → ISO 27001 → Findings & follow-up",
          "steps": [
            "In Findings & follow-up, describe the observed nonconformity or improvement opportunity and the evidence behind it.",
            "Assign corrective work and a target date. Review the outcome and its effectiveness before recording closure."
          ]
        },
        {
          "id": "iso-27001-2022-risk",
          "title": "Risks & treatment",
          "route": "frameworks/iso-27001-2022/risk",
          "path": "Frameworks → ISO 27001 → Risks & treatment",
          "steps": [
            "Open Risks & treatment and describe one risk in terms of a scoped asset or service, a threat and its consequence. Record the owner and assess likelihood and impact using the program’s method.",
            "Select the treatment, link actions and evidence, and review the residual position after the work is complete."
          ]
        },
        {
          "id": "iso-27001-2022-safeguard",
          "title": "Safeguard register",
          "route": "frameworks/iso-27001-2022/safeguard",
          "path": "Frameworks → ISO 27001 → Safeguard register",
          "steps": [
            "Open Safeguard register and identify the measure that addresses a risk. Record its scope, owner, related risk and how the team checks that it operates.",
            "Link current evidence, then review any gaps or changes with the risk owner."
          ]
        },
        {
          "id": "iso-27001-2022-policy",
          "title": "Policies & procedures",
          "route": "frameworks/iso-27001-2022/policy",
          "path": "Frameworks → ISO 27001 → Policies & procedures",
          "steps": [
            "In Policies & procedures, find the policy or procedure that supports this program. Review its owner, version, operating scope and due date.",
            "Record the proposed update and supporting evidence. Submit the saved revision for review and verify the approved version before client delivery."
          ]
        },
        {
          "id": "iso-27001-2022-work",
          "title": "Work schedule",
          "route": "frameworks/iso-27001-2022/work",
          "path": "Frameworks → ISO 27001 → Work schedule",
          "steps": [
            "Open Work schedule to see assigned, upcoming and overdue activities. Follow an item to its source record and inspect the owner and due date.",
            "Update the underlying work and revisit the schedule to verify the expected change."
          ]
        },
        {
          "id": "iso-27001-2022-action",
          "title": "All actions",
          "route": "frameworks/iso-27001-2022/action",
          "path": "Frameworks → ISO 27001 → All actions",
          "steps": [
            "In All actions, create or open a specific improvement. Describe the deliverable, accountable person, due date, and the record that originated the work.",
            "Link completion evidence and verify the outcome before marking the action finished."
          ]
        },
        {
          "id": "iso-27001-2022-evidence",
          "title": "Evidence",
          "route": "frameworks/iso-27001-2022/evidence",
          "path": "Frameworks → ISO 27001 → Evidence",
          "steps": [
            "Open Evidence in the active framework. Review the selected workspace’s evidence and link the supporting file to the specific program record.",
            "Confirm the period, source and scope before submitting the record for review. Reopen it to verify the evidence link was retained."
          ]
        },
        {
          "id": "iso-27001-2022-audit",
          "title": "Internal audits",
          "route": "frameworks/iso-27001-2022/audit",
          "path": "Frameworks → ISO 27001 → Internal audits",
          "steps": [
            "In Internal audits, define the scope, auditor, objectives and evidence to examine. Record what was sampled and the findings obtained.",
            "Assign any corrective action and verify the follow-up evidence at closure."
          ]
        },
        {
          "id": "iso-27001-2022-management-review",
          "title": "Management reviews",
          "route": "frameworks/iso-27001-2022/management_review",
          "path": "Frameworks → ISO 27001 → Management reviews",
          "steps": [
            "Open Management reviews to plan or document a leadership review. Record the date, inputs, decisions and those accountable for follow-up.",
            "Link supporting reports and create an action for each open decision. Review those actions at the next meeting."
          ]
        },
        {
          "id": "iso-27001-2022-policy-review",
          "title": "Policy reviews",
          "route": "frameworks/iso-27001-2022/policy_review",
          "path": "Frameworks → ISO 27001 → Policy reviews",
          "steps": [
            "Open Policy reviews and select the policy due for review. Compare the approved text with current practice and any recent change.",
            "Record the reviewer’s decision, follow-up actions and next review date, then retain the approved version."
          ]
        },
        {
          "id": "iso-27001-2022-reports",
          "title": "Reports",
          "route": "frameworks/iso-27001-2022/reports",
          "path": "Frameworks → ISO 27001 → Reports",
          "steps": [
            "Open Reports within the selected framework. Choose the output that addresses the stakeholder’s question and review its scope, dates and saved records.",
            "Trace a sample figure or finding to the underlying record. Preview the export before delivering it."
          ]
        },
        {
          "id": "iso-27001-2022-review",
          "title": "Awaiting approval",
          "route": "frameworks/iso-27001-2022/review",
          "path": "Frameworks → ISO 27001 → Awaiting approval",
          "steps": [
            "Open Awaiting approval and choose a submitted record. Compare the exact saved revision with the linked evidence and outstanding questions.",
            "Use the review decision available to your role. Return to the queue and review history to verify the result and who made it."
          ]
        },
        {
          "id": "iso-27001-2022-history",
          "title": "Review history",
          "route": "frameworks/iso-27001-2022/history",
          "path": "Frameworks → ISO 27001 → Review history",
          "steps": [
            "Open Review history and locate the record and revision under discussion. Read its recorded decision, reviewer and date.",
            "Compare that revision with the current record before describing it as approved. Retain the history reference with the deliverable."
          ]
        },
        {
          "id": "iso-27001-2022-program",
          "title": "Program scope",
          "route": "frameworks/iso-27001-2022/program",
          "path": "Frameworks → ISO 27001 → Program scope",
          "steps": [
            "Open Program scope and review the program owner, boundaries, objectives and review period. Describe the systems, services and providers that belong in the review.",
            "Save the draft and inspect its revision. Use this scope when you evaluate records, assign work and choose evidence."
          ]
        },
        {
          "id": "iso-27001-2022-help",
          "title": "Framework help",
          "route": "frameworks/iso-27001-2022/help",
          "path": "Frameworks → ISO 27001 → Framework help",
          "steps": [
            "Open Framework help inside the active program. Find the workflow that matches the decision in front of you and read its guidance and scope notes.",
            "Return to the record, apply the guidance to your own environment and retain the basis for your decision."
          ]
        }
      ]
    },
    {
      "id": "program-soc-2",
      "title": "SOC 2 in detail",
      "features": [
        {
          "id": "soc-2-dashboard",
          "title": "Dashboard",
          "route": "frameworks/soc-2/dashboard",
          "path": "Frameworks → SOC 2 → Dashboard",
          "steps": [
            "Open the framework dashboard from the workspace. Read the scope, next actions, pending reviews and records behind the totals.",
            "Select one outstanding item and verify its owner and due date. Return to the dashboard after saving the work to confirm that the same program reflects it."
          ]
        },
        {
          "id": "soc-2-program",
          "title": "Program scope",
          "route": "frameworks/soc-2/program",
          "path": "Frameworks → SOC 2 → Program scope",
          "steps": [
            "Open Program scope and review the program owner, boundaries, objectives and review period. Describe the systems, services and providers that belong in the review.",
            "Save the draft and inspect its revision. Use this scope when you evaluate records, assign work and choose evidence."
          ]
        },
        {
          "id": "soc-2-control-library",
          "title": "Control library",
          "route": "frameworks/soc-2/control_library",
          "path": "Frameworks → SOC 2 → Control library",
          "steps": [
            "Open Control library and choose a starter appropriate for the service and trust services categories in scope. Read its objective and suggested operating evidence.",
            "Tailor it to the organization’s people, frequency and systems. Review the newly added control before using it in audit preparation."
          ]
        },
        {
          "id": "soc-2-control",
          "title": "Controls",
          "route": "frameworks/soc-2/control",
          "path": "Frameworks → SOC 2 → Controls",
          "steps": [
            "In Controls, choose a customer-defined control and describe who performs it, when and on which systems. Identify its category, owner and evidence expectations.",
            "Link a sample from the review period and record any exception or remediation separately."
          ]
        },
        {
          "id": "soc-2-evidence-review",
          "title": "Evidence reviews",
          "route": "frameworks/soc-2/evidence_review",
          "path": "Frameworks → SOC 2 → Evidence reviews",
          "steps": [
            "Open Evidence reviews and select an evidence item for the period being assessed. Review relevance, source, coverage and the linked control.",
            "Document acceptance or follow-up and preserve the decision with the exact evidence reviewed."
          ]
        },
        {
          "id": "soc-2-system-description",
          "title": "System description",
          "route": "frameworks/soc-2/system_description",
          "path": "Frameworks → SOC 2 → System description",
          "steps": [
            "Open System description and add a component of the service description. Document service commitments, system boundaries, people, software and supporting providers as applicable.",
            "Review the description against the scope and review period before sharing with the auditor."
          ]
        },
        {
          "id": "soc-2-audit-request",
          "title": "Auditor requests",
          "route": "frameworks/soc-2/audit_request",
          "path": "Frameworks → SOC 2 → Auditor requests",
          "steps": [
            "Open Auditor requests and record the auditor’s request, applicable category, owner and due date. Clarify the review period and expected artifact.",
            "Link the reviewed response and verify fulfillment against the original request before closing it."
          ]
        },
        {
          "id": "soc-2-exception",
          "title": "Exceptions",
          "route": "frameworks/soc-2/exception",
          "path": "Frameworks → SOC 2 → Exceptions",
          "steps": [
            "Open Exceptions and document the approved deviation, affected control, reason and compensating measures.",
            "Identify the approver, expiry and review owner. Revisit the underlying control when the exception expires or operating conditions change."
          ]
        },
        {
          "id": "soc-2-access-review",
          "title": "Access reviews",
          "route": "frameworks/soc-2/access_review",
          "path": "Frameworks → SOC 2 → Access reviews",
          "steps": [
            "Open Access reviews, identify the system and review period, and record who reviewed the privileged and workforce access.",
            "Capture exceptions, removals and approvals. Retain the evidence of completed follow-up with the review."
          ]
        },
        {
          "id": "soc-2-vendor-review",
          "title": "Vendor reviews",
          "route": "frameworks/soc-2/vendor_review",
          "path": "Frameworks → SOC 2 → Vendor reviews",
          "steps": [
            "In Vendor reviews, identify the provider, service and relevant commitments. Inspect current assurance materials and any exceptions affecting the service.",
            "Record the conclusion, action owner and next review date, and link the evidence used."
          ]
        },
        {
          "id": "soc-2-availability-review",
          "title": "Availability reviews",
          "route": "frameworks/soc-2/availability_review",
          "path": "Frameworks → SOC 2 → Availability reviews",
          "steps": [
            "In Availability reviews, review the service commitments, relevant incidents and the evidence from monitoring or recovery exercises.",
            "Record gaps, decisions and responsible people. Track follow-up against the period and service in scope."
          ]
        },
        {
          "id": "soc-2-processing-review",
          "title": "Processing reviews",
          "route": "frameworks/soc-2/processing_review",
          "path": "Frameworks → SOC 2 → Processing reviews",
          "steps": [
            "Open Processing reviews and select the process in scope. Review evidence for completeness, accuracy, timing and exception handling as applicable.",
            "Document the sample, outcome and owner of any follow-up work."
          ]
        },
        {
          "id": "soc-2-privacy-review",
          "title": "Privacy reviews",
          "route": "frameworks/soc-2/privacy_review",
          "path": "Frameworks → SOC 2 → Privacy reviews",
          "steps": [
            "In Privacy reviews, identify the relevant service commitment and information-handling process. Review the supporting policy and a sanitized operating example.",
            "Record the decision, exceptions and required actions without attaching personal records to the walkthrough."
          ]
        },
        {
          "id": "soc-2-risk",
          "title": "Risks & treatment",
          "route": "frameworks/soc-2/risk",
          "path": "Frameworks → SOC 2 → Risks & treatment",
          "steps": [
            "Open Risks & treatment and describe one risk in terms of a scoped asset or service, a threat and its consequence. Record the owner and assess likelihood and impact using the program’s method.",
            "Select the treatment, link actions and evidence, and review the residual position after the work is complete."
          ]
        },
        {
          "id": "soc-2-policy",
          "title": "Policies & procedures",
          "route": "frameworks/soc-2/policy",
          "path": "Frameworks → SOC 2 → Policies & procedures",
          "steps": [
            "In Policies & procedures, find the policy or procedure that supports this program. Review its owner, version, operating scope and due date.",
            "Record the proposed update and supporting evidence. Submit the saved revision for review and verify the approved version before client delivery."
          ]
        },
        {
          "id": "soc-2-work",
          "title": "Work schedule",
          "route": "frameworks/soc-2/work",
          "path": "Frameworks → SOC 2 → Work schedule",
          "steps": [
            "Open Work schedule to see assigned, upcoming and overdue activities. Follow an item to its source record and inspect the owner and due date.",
            "Update the underlying work and revisit the schedule to verify the expected change."
          ]
        },
        {
          "id": "soc-2-action",
          "title": "All actions",
          "route": "frameworks/soc-2/action",
          "path": "Frameworks → SOC 2 → All actions",
          "steps": [
            "In All actions, create or open a specific improvement. Describe the deliverable, accountable person, due date, and the record that originated the work.",
            "Link completion evidence and verify the outcome before marking the action finished."
          ]
        },
        {
          "id": "soc-2-evidence",
          "title": "Evidence",
          "route": "frameworks/soc-2/evidence",
          "path": "Frameworks → SOC 2 → Evidence",
          "steps": [
            "Open Evidence in the active framework. Review the selected workspace’s evidence and link the supporting file to the specific program record.",
            "Confirm the period, source and scope before submitting the record for review. Reopen it to verify the evidence link was retained."
          ]
        },
        {
          "id": "soc-2-audit",
          "title": "Internal audits",
          "route": "frameworks/soc-2/audit",
          "path": "Frameworks → SOC 2 → Internal audits",
          "steps": [
            "In Internal audits, define the scope, auditor, objectives and evidence to examine. Record what was sampled and the findings obtained.",
            "Assign any corrective action and verify the follow-up evidence at closure."
          ]
        },
        {
          "id": "soc-2-management-review",
          "title": "Management reviews",
          "route": "frameworks/soc-2/management_review",
          "path": "Frameworks → SOC 2 → Management reviews",
          "steps": [
            "Open Management reviews to plan or document a leadership review. Record the date, inputs, decisions and those accountable for follow-up.",
            "Link supporting reports and create an action for each open decision. Review those actions at the next meeting."
          ]
        },
        {
          "id": "soc-2-policy-review",
          "title": "Policy reviews",
          "route": "frameworks/soc-2/policy_review",
          "path": "Frameworks → SOC 2 → Policy reviews",
          "steps": [
            "Open Policy reviews and select the policy due for review. Compare the approved text with current practice and any recent change.",
            "Record the reviewer’s decision, follow-up actions and next review date, then retain the approved version."
          ]
        },
        {
          "id": "soc-2-reports",
          "title": "Reports",
          "route": "frameworks/soc-2/reports",
          "path": "Frameworks → SOC 2 → Reports",
          "steps": [
            "Open Reports within the selected framework. Choose the output that addresses the stakeholder’s question and review its scope, dates and saved records.",
            "Trace a sample figure or finding to the underlying record. Preview the export before delivering it."
          ]
        },
        {
          "id": "soc-2-review",
          "title": "Awaiting approval",
          "route": "frameworks/soc-2/review",
          "path": "Frameworks → SOC 2 → Awaiting approval",
          "steps": [
            "Open Awaiting approval and choose a submitted record. Compare the exact saved revision with the linked evidence and outstanding questions.",
            "Use the review decision available to your role. Return to the queue and review history to verify the result and who made it."
          ]
        },
        {
          "id": "soc-2-history",
          "title": "Review history",
          "route": "frameworks/soc-2/history",
          "path": "Frameworks → SOC 2 → Review history",
          "steps": [
            "Open Review history and locate the record and revision under discussion. Read its recorded decision, reviewer and date.",
            "Compare that revision with the current record before describing it as approved. Retain the history reference with the deliverable."
          ]
        },
        {
          "id": "soc-2-help",
          "title": "Framework help",
          "route": "frameworks/soc-2/help",
          "path": "Frameworks → SOC 2 → Framework help",
          "steps": [
            "Open Framework help inside the active program. Find the workflow that matches the decision in front of you and read its guidance and scope notes.",
            "Return to the record, apply the guidance to your own environment and retain the basis for your decision."
          ]
        }
      ]
    },
    {
      "id": "program-hipaa",
      "title": "HIPAA in detail",
      "features": [
        {
          "id": "hipaa-dashboard",
          "title": "Dashboard",
          "route": "frameworks/hipaa/dashboard",
          "path": "Frameworks → HIPAA → Dashboard",
          "steps": [
            "Open the framework dashboard from the workspace. Read the scope, next actions, pending reviews and records behind the totals.",
            "Select one outstanding item and verify its owner and due date. Return to the dashboard after saving the work to confirm that the same program reflects it."
          ]
        },
        {
          "id": "hipaa-program",
          "title": "Program scope",
          "route": "frameworks/hipaa/program",
          "path": "Frameworks → HIPAA → Program scope",
          "steps": [
            "Open Program scope and review the program owner, boundaries, objectives and review period. Describe the systems, services and providers that belong in the review.",
            "Save the draft and inspect its revision. Use this scope when you evaluate records, assign work and choose evidence."
          ]
        },
        {
          "id": "hipaa-hipaa-library",
          "title": "Requirement library",
          "route": "frameworks/hipaa/hipaa_library",
          "path": "Frameworks → HIPAA → Requirement library",
          "steps": [
            "Open Requirement library and select the topic that applies to the organization’s role and operations. Read its preparation guidance and evidence examples.",
            "Follow it into the corresponding safeguard assessment and document the workspace-specific rationale with sanitized records."
          ]
        },
        {
          "id": "hipaa-hipaa-safeguard",
          "title": "Safeguards & assessments",
          "route": "frameworks/hipaa/hipaa_safeguard",
          "path": "Frameworks → HIPAA → Safeguards & assessments",
          "steps": [
            "In Safeguards & assessments, open the applicable safeguard. Describe the current practice, scope, owner and any gap.",
            "Link sanitized evidence or a permitted external reference, then save the revision and request review."
          ]
        },
        {
          "id": "hipaa-risk",
          "title": "Risks & treatment",
          "route": "frameworks/hipaa/risk",
          "path": "Frameworks → HIPAA → Risks & treatment",
          "steps": [
            "Open Risks & treatment and describe one risk in terms of a scoped asset or service, a threat and its consequence. Record the owner and assess likelihood and impact using the program’s method.",
            "Select the treatment, link actions and evidence, and review the residual position after the work is complete."
          ]
        },
        {
          "id": "hipaa-hipaa-asset",
          "title": "Systems & assets",
          "route": "frameworks/hipaa/hipaa_asset",
          "path": "Frameworks → HIPAA → Systems & assets",
          "steps": [
            "Open Systems & assets and document the system, service or device type that supports the scoped operation. Record its owner and relationship to information flows.",
            "Use sanitized descriptions and verify the asset’s connection to relevant safeguards."
          ]
        },
        {
          "id": "hipaa-hipaa-flow",
          "title": "Information flows",
          "route": "frameworks/hipaa/hipaa_flow",
          "path": "Frameworks → HIPAA → Information flows",
          "steps": [
            "Open Information flows and describe the source, destination, purpose and responsible parties for one representative flow.",
            "Link the relevant systems and safeguards. Use process descriptions and synthetic examples in place of patient records."
          ]
        },
        {
          "id": "hipaa-policy",
          "title": "Policies & procedures",
          "route": "frameworks/hipaa/policy",
          "path": "Frameworks → HIPAA → Policies & procedures",
          "steps": [
            "In Policies & procedures, find the policy or procedure that supports this program. Review its owner, version, operating scope and due date.",
            "Record the proposed update and supporting evidence. Submit the saved revision for review and verify the approved version before client delivery."
          ]
        },
        {
          "id": "hipaa-hipaa-vendor",
          "title": "Vendors & BAAs",
          "route": "frameworks/hipaa/hipaa_vendor",
          "path": "Frameworks → HIPAA → Vendors & BAAs",
          "steps": [
            "Open Vendors & BAAs and identify the vendor, services and responsibility owner. Review the applicable agreement, status, scope and review dates.",
            "Record follow-up for missing or outdated agreements and retain an appropriate reference."
          ]
        },
        {
          "id": "hipaa-hipaa-training",
          "title": "Training & acknowledgments",
          "route": "frameworks/hipaa/hipaa_training",
          "path": "Frameworks → HIPAA → Training & acknowledgments",
          "steps": [
            "In Training & acknowledgments, identify the workforce group, training topic and expected completion. Review the period and sanitized evidence of completion.",
            "Record exceptions, accountable owners and follow-up dates."
          ]
        },
        {
          "id": "hipaa-hipaa-privacy",
          "title": "Privacy procedures",
          "route": "frameworks/hipaa/hipaa_privacy",
          "path": "Frameworks → HIPAA → Privacy procedures",
          "steps": [
            "Open Privacy procedures and describe the operating process, responsible people and escalation route.",
            "Review the procedure using a sanitized scenario, link supporting material, and assign follow-up for unresolved issues."
          ]
        },
        {
          "id": "hipaa-hipaa-incident",
          "title": "Incidents & notification review",
          "route": "frameworks/hipaa/hipaa_incident",
          "path": "Frameworks → HIPAA → Incidents & notification review",
          "steps": [
            "Open Incidents & notification review and record a sanitized incident summary, timing and who owns the review.",
            "Document the decision process and follow-up using references to the authorized incident system. Obtain the appropriate privacy or legal review for a real event."
          ]
        },
        {
          "id": "hipaa-work",
          "title": "Work schedule",
          "route": "frameworks/hipaa/work",
          "path": "Frameworks → HIPAA → Work schedule",
          "steps": [
            "Open Work schedule to see assigned, upcoming and overdue activities. Follow an item to its source record and inspect the owner and due date.",
            "Update the underlying work and revisit the schedule to verify the expected change."
          ]
        },
        {
          "id": "hipaa-action",
          "title": "All actions",
          "route": "frameworks/hipaa/action",
          "path": "Frameworks → HIPAA → All actions",
          "steps": [
            "In All actions, create or open a specific improvement. Describe the deliverable, accountable person, due date, and the record that originated the work.",
            "Link completion evidence and verify the outcome before marking the action finished."
          ]
        },
        {
          "id": "hipaa-evidence",
          "title": "Evidence",
          "route": "frameworks/hipaa/evidence",
          "path": "Frameworks → HIPAA → Evidence",
          "steps": [
            "Open Evidence in the active framework. Review the selected workspace’s evidence and link the supporting file to the specific program record.",
            "Confirm the period, source and scope before submitting the record for review. Reopen it to verify the evidence link was retained."
          ]
        },
        {
          "id": "hipaa-audit",
          "title": "Internal audits",
          "route": "frameworks/hipaa/audit",
          "path": "Frameworks → HIPAA → Internal audits",
          "steps": [
            "In Internal audits, define the scope, auditor, objectives and evidence to examine. Record what was sampled and the findings obtained.",
            "Assign any corrective action and verify the follow-up evidence at closure."
          ]
        },
        {
          "id": "hipaa-management-review",
          "title": "Management reviews",
          "route": "frameworks/hipaa/management_review",
          "path": "Frameworks → HIPAA → Management reviews",
          "steps": [
            "Open Management reviews to plan or document a leadership review. Record the date, inputs, decisions and those accountable for follow-up.",
            "Link supporting reports and create an action for each open decision. Review those actions at the next meeting."
          ]
        },
        {
          "id": "hipaa-policy-review",
          "title": "Policy reviews",
          "route": "frameworks/hipaa/policy_review",
          "path": "Frameworks → HIPAA → Policy reviews",
          "steps": [
            "Open Policy reviews and select the policy due for review. Compare the approved text with current practice and any recent change.",
            "Record the reviewer’s decision, follow-up actions and next review date, then retain the approved version."
          ]
        },
        {
          "id": "hipaa-reports",
          "title": "Reports",
          "route": "frameworks/hipaa/reports",
          "path": "Frameworks → HIPAA → Reports",
          "steps": [
            "Open Reports within the selected framework. Choose the output that addresses the stakeholder’s question and review its scope, dates and saved records.",
            "Trace a sample figure or finding to the underlying record. Preview the export before delivering it."
          ]
        },
        {
          "id": "hipaa-review",
          "title": "Awaiting approval",
          "route": "frameworks/hipaa/review",
          "path": "Frameworks → HIPAA → Awaiting approval",
          "steps": [
            "Open Awaiting approval and choose a submitted record. Compare the exact saved revision with the linked evidence and outstanding questions.",
            "Use the review decision available to your role. Return to the queue and review history to verify the result and who made it."
          ]
        },
        {
          "id": "hipaa-history",
          "title": "Review history",
          "route": "frameworks/hipaa/history",
          "path": "Frameworks → HIPAA → Review history",
          "steps": [
            "Open Review history and locate the record and revision under discussion. Read its recorded decision, reviewer and date.",
            "Compare that revision with the current record before describing it as approved. Retain the history reference with the deliverable."
          ]
        },
        {
          "id": "hipaa-help",
          "title": "Framework help",
          "route": "frameworks/hipaa/help",
          "path": "Frameworks → HIPAA → Framework help",
          "steps": [
            "Open Framework help inside the active program. Find the workflow that matches the decision in front of you and read its guidance and scope notes.",
            "Return to the record, apply the guidance to your own environment and retain the basis for your decision."
          ]
        }
      ]
    },
    {
      "id": "program-pci-dss-4-0-1",
      "title": "PCI DSS 4.0.1 in detail",
      "features": [
        {
          "id": "pci-dss-4-0-1-dashboard",
          "title": "Dashboard",
          "route": "frameworks/pci-dss-4.0.1/dashboard",
          "path": "Frameworks → PCI DSS 4.0.1 → Dashboard",
          "steps": [
            "Open the framework dashboard from the workspace. Read the scope, next actions, pending reviews and records behind the totals.",
            "Select one outstanding item and verify its owner and due date. Return to the dashboard after saving the work to confirm that the same program reflects it."
          ]
        },
        {
          "id": "pci-dss-4-0-1-getting-started",
          "title": "Guided setup",
          "route": "frameworks/pci-dss-4.0.1/getting_started",
          "path": "Frameworks → PCI DSS 4.0.1 → Guided setup",
          "steps": [
            "Open Guided setup and review the steps still outstanding for this program. Start with the workspace scope and the accountable owner.",
            "Follow the next available setup action, save its record and return to guided setup to see which work is still required."
          ]
        },
        {
          "id": "pci-dss-4-0-1-program",
          "title": "Program scope",
          "route": "frameworks/pci-dss-4.0.1/program",
          "path": "Frameworks → PCI DSS 4.0.1 → Program scope",
          "steps": [
            "Open Program scope and review the program owner, boundaries, objectives and review period. Describe the systems, services and providers that belong in the review.",
            "Save the draft and inspect its revision. Use this scope when you evaluate records, assign work and choose evidence."
          ]
        },
        {
          "id": "pci-dss-4-0-1-pci-scope",
          "title": "Payment channels & scope",
          "route": "frameworks/pci-dss-4.0.1/pci_scope",
          "path": "Frameworks → PCI DSS 4.0.1 → Payment channels & scope",
          "steps": [
            "In Payment channels & scope, create a separate record for each distinct payment channel. Trace the flow, participating systems, providers and boundaries.",
            "Record the handling model and scope rationale, then review it with the responsible owner using sanitized descriptions."
          ]
        },
        {
          "id": "pci-dss-4-0-1-pci-library",
          "title": "Preparation guide",
          "route": "frameworks/pci-dss-4.0.1/pci_library",
          "path": "Frameworks → PCI DSS 4.0.1 → Preparation guide",
          "steps": [
            "Open Preparation guide and select the topic relevant to your payment environment. Read the original guidance and identify the evidence and owners needed for review.",
            "Apply it to a specific practice assessment and verify the scope with the responsible assessor."
          ]
        },
        {
          "id": "pci-dss-4-0-1-pci-requirement",
          "title": "Practice assessments",
          "route": "frameworks/pci-dss-4.0.1/pci_requirement",
          "path": "Frameworks → PCI DSS 4.0.1 → Practice assessments",
          "steps": [
            "Open Practice assessments and select a practice in scope. Explain the observed implementation and distinguish it from planned work.",
            "Link the test evidence and any remaining actions. Review the result within the correct payment channel."
          ]
        },
        {
          "id": "pci-dss-4-0-1-pci-provider",
          "title": "Provider responsibilities",
          "route": "frameworks/pci-dss-4.0.1/pci_provider",
          "path": "Frameworks → PCI DSS 4.0.1 → Provider responsibilities",
          "steps": [
            "Open Provider responsibilities and record the service, scope and responsibility allocation. Identify evidence supporting what the provider performs.",
            "Document retained customer responsibilities and any gaps. Review the decision when the agreement or service changes."
          ]
        },
        {
          "id": "pci-dss-4-0-1-pci-activity",
          "title": "Recurring activities",
          "route": "frameworks/pci-dss-4.0.1/pci_activity",
          "path": "Frameworks → PCI DSS 4.0.1 → Recurring activities",
          "steps": [
            "In Recurring activities, specify the activity, frequency, responsible person and evidence that will demonstrate completion.",
            "Check the last and next due dates, record the result and follow up missed occurrences."
          ]
        },
        {
          "id": "pci-dss-4-0-1-pci-tra",
          "title": "Targeted risk analyses",
          "route": "frameworks/pci-dss-4.0.1/pci_tra",
          "path": "Frameworks → PCI DSS 4.0.1 → Targeted risk analyses",
          "steps": [
            "Open Targeted risk analyses and identify the activity, assets, threats and factors informing the analysis. Record the rationale for the chosen frequency or treatment.",
            "Retain the reviewer and date and reassess when relevant circumstances change."
          ]
        },
        {
          "id": "pci-dss-4-0-1-pci-test",
          "title": "Testing & scan evidence",
          "route": "frameworks/pci-dss-4.0.1/pci_test",
          "path": "Frameworks → PCI DSS 4.0.1 → Testing & scan evidence",
          "steps": [
            "Open Testing & scan evidence and document scope, tester, test type, dates, outcome and supporting references.",
            "Link findings to remediation and retest evidence. Review that the retest covers the same assets before closing the work."
          ]
        },
        {
          "id": "pci-dss-4-0-1-policy",
          "title": "Policies & procedures",
          "route": "frameworks/pci-dss-4.0.1/policy",
          "path": "Frameworks → PCI DSS 4.0.1 → Policies & procedures",
          "steps": [
            "In Policies & procedures, find the policy or procedure that supports this program. Review its owner, version, operating scope and due date.",
            "Record the proposed update and supporting evidence. Submit the saved revision for review and verify the approved version before client delivery."
          ]
        },
        {
          "id": "pci-dss-4-0-1-risk",
          "title": "Risks & treatment",
          "route": "frameworks/pci-dss-4.0.1/risk",
          "path": "Frameworks → PCI DSS 4.0.1 → Risks & treatment",
          "steps": [
            "Open Risks & treatment and describe one risk in terms of a scoped asset or service, a threat and its consequence. Record the owner and assess likelihood and impact using the program’s method.",
            "Select the treatment, link actions and evidence, and review the residual position after the work is complete."
          ]
        },
        {
          "id": "pci-dss-4-0-1-work",
          "title": "Work schedule",
          "route": "frameworks/pci-dss-4.0.1/work",
          "path": "Frameworks → PCI DSS 4.0.1 → Work schedule",
          "steps": [
            "Open Work schedule to see assigned, upcoming and overdue activities. Follow an item to its source record and inspect the owner and due date.",
            "Update the underlying work and revisit the schedule to verify the expected change."
          ]
        },
        {
          "id": "pci-dss-4-0-1-action",
          "title": "All actions",
          "route": "frameworks/pci-dss-4.0.1/action",
          "path": "Frameworks → PCI DSS 4.0.1 → All actions",
          "steps": [
            "In All actions, create or open a specific improvement. Describe the deliverable, accountable person, due date, and the record that originated the work.",
            "Link completion evidence and verify the outcome before marking the action finished."
          ]
        },
        {
          "id": "pci-dss-4-0-1-evidence",
          "title": "Evidence",
          "route": "frameworks/pci-dss-4.0.1/evidence",
          "path": "Frameworks → PCI DSS 4.0.1 → Evidence",
          "steps": [
            "Open Evidence in the active framework. Review the selected workspace’s evidence and link the supporting file to the specific program record.",
            "Confirm the period, source and scope before submitting the record for review. Reopen it to verify the evidence link was retained."
          ]
        },
        {
          "id": "pci-dss-4-0-1-audit",
          "title": "Internal audits",
          "route": "frameworks/pci-dss-4.0.1/audit",
          "path": "Frameworks → PCI DSS 4.0.1 → Internal audits",
          "steps": [
            "In Internal audits, define the scope, auditor, objectives and evidence to examine. Record what was sampled and the findings obtained.",
            "Assign any corrective action and verify the follow-up evidence at closure."
          ]
        },
        {
          "id": "pci-dss-4-0-1-management-review",
          "title": "Management reviews",
          "route": "frameworks/pci-dss-4.0.1/management_review",
          "path": "Frameworks → PCI DSS 4.0.1 → Management reviews",
          "steps": [
            "Open Management reviews to plan or document a leadership review. Record the date, inputs, decisions and those accountable for follow-up.",
            "Link supporting reports and create an action for each open decision. Review those actions at the next meeting."
          ]
        },
        {
          "id": "pci-dss-4-0-1-policy-review",
          "title": "Policy reviews",
          "route": "frameworks/pci-dss-4.0.1/policy_review",
          "path": "Frameworks → PCI DSS 4.0.1 → Policy reviews",
          "steps": [
            "Open Policy reviews and select the policy due for review. Compare the approved text with current practice and any recent change.",
            "Record the reviewer’s decision, follow-up actions and next review date, then retain the approved version."
          ]
        },
        {
          "id": "pci-dss-4-0-1-reports",
          "title": "Reports",
          "route": "frameworks/pci-dss-4.0.1/reports",
          "path": "Frameworks → PCI DSS 4.0.1 → Reports",
          "steps": [
            "Open Reports within the selected framework. Choose the output that addresses the stakeholder’s question and review its scope, dates and saved records.",
            "Trace a sample figure or finding to the underlying record. Preview the export before delivering it."
          ]
        },
        {
          "id": "pci-dss-4-0-1-review",
          "title": "Awaiting approval",
          "route": "frameworks/pci-dss-4.0.1/review",
          "path": "Frameworks → PCI DSS 4.0.1 → Awaiting approval",
          "steps": [
            "Open Awaiting approval and choose a submitted record. Compare the exact saved revision with the linked evidence and outstanding questions.",
            "Use the review decision available to your role. Return to the queue and review history to verify the result and who made it."
          ]
        },
        {
          "id": "pci-dss-4-0-1-history",
          "title": "Review history",
          "route": "frameworks/pci-dss-4.0.1/history",
          "path": "Frameworks → PCI DSS 4.0.1 → Review history",
          "steps": [
            "Open Review history and locate the record and revision under discussion. Read its recorded decision, reviewer and date.",
            "Compare that revision with the current record before describing it as approved. Retain the history reference with the deliverable."
          ]
        },
        {
          "id": "pci-dss-4-0-1-help",
          "title": "Framework help",
          "route": "frameworks/pci-dss-4.0.1/help",
          "path": "Frameworks → PCI DSS 4.0.1 → Framework help",
          "steps": [
            "Open Framework help inside the active program. Find the workflow that matches the decision in front of you and read its guidance and scope notes.",
            "Return to the record, apply the guidance to your own environment and retain the basis for your decision."
          ]
        }
      ]
    },
    {
      "id": "additional",
      "title": "Additional workspace and partner workflows",
      "features": [
        {
          "id": "palo-alto",
          "title": "Review Palo Alto firewall evidence",
          "route": "integrations",
          "path": "Integrations → Palo Alto Networks",
          "steps": [
            "Select the supported Palo Alto connection for the workspace and review its available setup and authorization options. Identify the firewall or management scope before collecting configuration evidence.",
            "Read the returned observations with their source and timestamp, then compare the relevant rule or boundary with the control requirement. Retain the reviewed evidence and identify any collection gaps."
          ]
        },
        {
          "id": "directory",
          "title": "Inspect directory roles and mailbox forwarding",
          "route": "m365-operations/clients",
          "path": "Microsoft 365 → Connections → Bulk operations → Tenant checks",
          "steps": [
            "In Connections, select the client under Managed tenants. Check the company name and cloud before opening Bulk operations.",
            "Open Tenant checks and expand Inspect tenant details without a baseline comparison. These checks are read-only.",
            "Select a directory role or mailbox forwarding check. Confirm the client and review the results before planning any changes."
          ]
        },
        {
          "id": "portfolio-keeko",
          "title": "Review authorized clients with Keeko",
          "route": "cmmc-assistant",
          "path": "Keeko AI → My clients",
          "steps": [
            "Choose My clients when available to the signed-in provider user. Ask for a summary of overdue work or recent Microsoft sync status across authorized workspaces.",
            "Inspect Sources for this answer, then open one named client workspace to check the underlying control and evidence. Keep client-specific results within that workspace."
          ]
        },
        {
          "id": "session-access",
          "title": "Sign in with email or a passkey",
          "route": "team",
          "path": "Sign in → Verify your account",
          "steps": [
            "To sign in by email, use the address on your invitation. Enter your password, then choose Sign in with Email.",
            "When prompted, enter the six-digit code from your email and select Verify sign-in code.",
            "If you already registered a passkey, choose Sign in with a passkey and follow your device prompt. Check the workspace name after signing in."
          ]
        },
        {
          "id": "audit-readiness",
          "title": "Review control results and evidence coverage",
          "route": "reports/gap-assessment",
          "path": "Reports → Gap Assessment → Control",
          "steps": [
            "Choose an open gap from the report and trace it to its control and assessment objectives. Compare the recorded status with the source evidence and responsibility assignment.",
            "Review exceptions and the linked POA&M where appropriate. Return to the report after saving and verify the same scope and reporting date."
          ]
        },
        {
          "id": "attachments",
          "title": "Exchange workspace data using import and export",
          "route": "guide",
          "path": "Help → Import / Export Data",
          "steps": [
            "Choose the specific workspace, framework and data type before importing. Download the corresponding template and inspect identifiers, headers and required fields.",
            "Preview the available mappings, review the change set and retain a before-export. Verify representative records after import and store the exported file according to the client’s access rules."
          ]
        }
      ]
    },
    {
      "id": "workspace-records",
      "title": "Records, reviews and account tools",
      "features": [
        {
          "id": "audit-setup",
          "title": "Set up an enrolled recurring log review",
          "route": "tasks",
          "path": "My Work → Weekly audit → Setup",
          "steps": [
            "Confirm the enrolled workspace’s review cadence, source list, preparation tasks and sign-off responsibility. Define who gathers each source and which evidence references are acceptable.",
            "Preview the saved setup before copying a template. Check the new local owners, dates and matrix version before starting the first review."
          ]
        },
        {
          "id": "audit-signoff",
          "title": "Complete preparation, failure review and sign-off",
          "route": "tasks",
          "path": "My Work → Weekly audit → Current review",
          "steps": [
            "Open the review for the correct period and complete each preparation task. For an unavailable source, record the failure and the follow-up owner instead of marking it reviewed.",
            "Attach the permitted evidence or reference, submit the review and obtain the required sign-off. Verify restoration separately and download the saved review PDF for the period."
          ]
        },
        {
          "id": "change-register",
          "title": "Work a change and incident register",
          "route": "tasks",
          "path": "My Work → Operational trackers",
          "steps": [
            "Choose the change or incident register for the selected client. Open the record and verify the affected systems, event time, owner and linked control.",
            "For a change, document its approval and outcome. For an incident, document triage, response and follow-up. Link evidence and review closure before updating the register."
          ]
        },
        {
          "id": "risk-register",
          "title": "Revisit accepted risk and physical access records",
          "route": "tasks",
          "path": "My Work → Operational trackers / Accepted-risk reviews",
          "steps": [
            "Open the risk register, inspect the basis for accepting the risk and identify its accountable owner and next review date.",
            "For physical access, review the scoped location, authorization and supporting record. Document corrective work, link its evidence and retain the decision for the next review."
          ]
        },
        {
          "id": "user-preferences",
          "title": "Manage workspace links and account relationships",
          "route": "team",
          "path": "Team → Account connection",
          "steps": [
            "Review the displayed account-to-workspace relationship and identify the owner before making team or billing changes. Check whether access is direct or through a provider.",
            "When reviewing a handoff or relationship change, inspect which roles remain and which users will need an invitation. Verify the resulting workspace list from the intended account."
          ]
        },
        {
          "id": "capacity",
          "title": "Review purchased workspace capacity",
          "route": "admin",
          "path": "Admin → Monthly workspace add-ons → View purchases",
          "steps": [
            "Open the purchased workspace capacity view and inspect its billing owner, quantity, purchase status and assignments. Compare any paid but unassigned capacity with the intended customer workspace.",
            "Review the underlying purchase record before a provisioning correction. Reopen the account breakdown afterward and check that recurring revenue and capacity are counted once."
          ]
        }
      ]
    },
    {
      "id": "program-ftc-safeguards-16cfr314",
      "title": "FTC Safeguards in detail",
      "features": [
        {
          "id": "ftc-safeguards-16cfr314-dashboard",
          "title": "FTC Safeguards dashboard",
          "route": "frameworks/ftc-safeguards-16cfr314/dashboard",
          "path": "Frameworks → FTC Safeguards → FTC Safeguards dashboard",
          "steps": [
            "Open FTC Safeguards for the selected client. Check the program scope and see which safeguards still need a decision.",
            "Compare assessed items with approved reviews. Look for overdue work and stale reviews before you use these counts in a report. Only current approvals of implemented safeguards count toward implementation progress."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-program",
          "title": "Program scope",
          "route": "frameworks/ftc-safeguards-16cfr314/program",
          "path": "Frameworks → FTC Safeguards → Program scope",
          "steps": [
            "Identify the institution, covered activities and customer information in scope. Document who reviewed the decision and why.",
            "If a limited exemption may apply, record its basis. Review the affected requirements individually and keep the other safeguards in scope."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-qi",
          "title": "Qualified Individual",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_qi",
          "path": "Frameworks → FTC Safeguards → Qualified Individual",
          "steps": [
            "Record who oversees the information security program, their appointment date and what qualifies them for the role.",
            "For an external appointment, document senior oversight, retained responsibilities and how the provider protects this institution."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-inventory",
          "title": "Information inventory",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_inventory",
          "path": "Frameworks → FTC Safeguards → Information inventory",
          "steps": [
            "Describe one category of customer information. Identify the systems, locations and service providers that handle it.",
            "Record the retention and disposal approach. Use descriptions and protected references, keeping actual customer records out of the inventory."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-wisp",
          "title": "Written information security program (WISP)",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_wisp",
          "path": "Frameworks → FTC Safeguards → Written information security program (WISP)",
          "steps": [
            "Start a version of the written security program. Set its effective date and describe the administrative, technical and physical safeguards.",
            "Explain how the program addresses risks, provider oversight and incidents. Schedule the next review and capture changes in a new revision."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-library",
          "title": "Requirements library",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_library",
          "path": "Frameworks → FTC Safeguards → Requirements library",
          "steps": [
            "Open the requirements library and choose a citation to review. Read the assessment prompt and suggested supporting material.",
            "Check how the requirement applies to this institution before recording an assessment. A crosswalk match alone cannot establish that a safeguard works."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-safeguard",
          "title": "Safeguard assessments",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_safeguard",
          "path": "Frameworks → FTC Safeguards → Safeguard assessments",
          "steps": [
            "Pick a safeguard and record its applicability, implementation and rationale. Link relevant evidence from this workspace.",
            "Review the evidence period and scope before approval. A verified Microsoft setting can support a finding while leaving other work open."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-risk",
          "title": "Risk assessments",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_risk",
          "path": "Frameworks → FTC Safeguards → Risk assessments",
          "steps": [
            "Describe a threat to customer information, the criteria you used to evaluate it and the safeguards already in place.",
            "Document the decision to mitigate or accept the risk, assign responsibility and schedule a reassessment when circumstances change."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-provider",
          "title": "Service providers",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_provider",
          "path": "Frameworks → FTC Safeguards → Service providers",
          "steps": [
            "Identify the provider and the services that involve customer information. Record the diligence review and contractual safeguards.",
            "Check for contract gaps, link supporting records and schedule the next assessment based on the risk of this service."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-test",
          "title": "Testing and monitoring",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_test",
          "path": "Frameworks → FTC Safeguards → Testing and monitoring",
          "steps": [
            "Document what was monitored or tested, which systems were covered and when the activity occurred.",
            "Record findings, link a sanitized results summary and schedule follow-up. Check that the testing approach fits the risks in scope."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-training",
          "title": "Training",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_training",
          "path": "Frameworks → FTC Safeguards → Training",
          "steps": [
            "Record the audience, training topic and completion period. Distinguish staff awareness from training for security personnel.",
            "Link a summary of completion and identify gaps. Assign follow-up for missing training and set the next review date."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-incident",
          "title": "Incidents and notification review",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_incident",
          "path": "Frameworks → FTC Safeguards → Incidents and notification review",
          "steps": [
            "Record when the incident was discovered and what information may be affected. Keep personal details in the restricted incident system.",
            "Escalate possible notification events immediately. Review the applicable deadline with counsel and track the decision here. Dakeeko does not file notices."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-policy",
          "title": "Policies and procedures",
          "route": "frameworks/ftc-safeguards-16cfr314/policy",
          "path": "Frameworks → FTC Safeguards → Policies and procedures",
          "steps": [
            "Record a policy or procedure that supports this program. Identify the owner and explain which safeguard it addresses.",
            "Link the current version, check the effective date and plan the next review. Confirm that implementation matches the written procedure."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-work",
          "title": "Work schedule",
          "route": "frameworks/ftc-safeguards-16cfr314/work",
          "path": "Frameworks → FTC Safeguards → Work schedule",
          "steps": [
            "Use the work schedule to review upcoming obligations and overdue records for this client.",
            "Open a priority item, confirm the responsible owner and review the next date. Revisit the schedule after updating the record."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-action",
          "title": "All actions",
          "route": "frameworks/ftc-safeguards-16cfr314/action",
          "path": "Frameworks → FTC Safeguards → All actions",
          "steps": [
            "Create a follow-up action for a gap. Describe what must change, assign an owner and choose a due date.",
            "Connect the action to its supporting records. Verify the result and attach evidence before requesting closure."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-review",
          "title": "Awaiting approval",
          "route": "frameworks/ftc-safeguards-16cfr314/review",
          "path": "Frameworks → FTC Safeguards → Awaiting approval",
          "steps": [
            "Open a draft and check its scope, decisions and supporting evidence against the current program.",
            "Approve only the revision you reviewed. If the scope or supporting material changes, check the affected records again."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-evidence",
          "title": "Evidence",
          "route": "frameworks/ftc-safeguards-16cfr314/evidence",
          "path": "Frameworks → FTC Safeguards → Evidence",
          "steps": [
            "Find an artifact in the selected workspace and check the period, systems and safeguards it actually covers.",
            "Reuse a relevant reference across programs in this client. Document the FTC conclusion separately and keep raw customer information out."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-history",
          "title": "Review history",
          "route": "frameworks/ftc-safeguards-16cfr314/history",
          "path": "Frameworks → FTC Safeguards → Review history",
          "steps": [
            "Use the review history to trace a change to a program record. Check which revision was reviewed and when.",
            "Compare that event with the current record before relying on an earlier approval. Reopen the review if the supporting facts have changed."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-ftc-annual",
          "title": "Qualified Individual annual reports",
          "route": "frameworks/ftc-safeguards-16cfr314/ftc_annual",
          "path": "Frameworks → FTC Safeguards → Qualified Individual annual reports",
          "steps": [
            "Choose a reporting period, the Qualified Individual and the governing body or senior officer receiving the report.",
            "Summarize program status, material risks, provider oversight, testing, incidents and recommendations. Record presentation of the report separately."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-reports",
          "title": "Reports",
          "route": "frameworks/ftc-safeguards-16cfr314/reports",
          "path": "Frameworks → FTC Safeguards → Reports",
          "steps": [
            "Open reports and select the output that fits your review. Check the client, scope and reporting period before exporting.",
            "Identify drafts, unresolved safeguards and exceptions. Share the reviewed report through an approved channel and retain evidence of delivery."
          ]
        },
        {
          "id": "ftc-safeguards-16cfr314-help",
          "title": "FTC Safeguards help",
          "route": "frameworks/ftc-safeguards-16cfr314/help",
          "path": "Frameworks → FTC Safeguards → FTC Safeguards help",
          "steps": [
            "Start with program scope and the Qualified Individual, then inventory how the institution handles customer information.",
            "Use the library to plan your assessment. Consult the rule and qualified advisers for decisions about coverage, exemptions and notification."
          ]
        }
      ]
    }
  ]
});
