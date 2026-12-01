/* ReachLMS Guides: admin content */
(function(){
const {art,P,H,steps,fig,tip,note,warn,ul,ok,pre,applies,L} = window.RL;
const A = (cat, id, t, s, kw, body) => art('admin', cat, id, t, s, kw, body);

A('Admin basics','a-open','Open your admin account',
'Administrators have an extra Admin link in Global Navigation.',
'admin account sub-account all accounts open admin',
()=>`
${fig('a_admin_tray','The Admin menu.')}
${steps(['Select <b>Admin</b> in Global Navigation (the main menu on the left).','Select your account, for example <b>ReachLMS Demo</b>, or <b>All Accounts</b> to see every account you manage.'])}
${P('Your account may be split into sub-accounts, for example by department or campus. Each sub-account can have its own admins, settings, themes and shared resources. Settings locked at a higher level apply to every sub-account below it.')}
${note('What you see depends on your role','The links and tools in an account depend on your admin role, whether you manage the main account or a sub-account, and which features are turned on. If an option in these guides is unavailable, contact your institution\'s main ReachLMS administrator.')}`);

A('Admin basics','a-tour','Find your way around the account menu',
'What each link in the account menu is for.',
'account menu courses people statistics permissions themes admin tools settings',
()=>`
${fig('a_courses','The account menu is on the left.')}
${ul([
 '<b>Courses</b> and <b>People</b>: find and manage courses and users.',
 '<b>Statistics</b>: recent activity in the account.',
 '<b>Permissions</b>: what each role can do.',
 '<b>Outcomes</b>, <b>Rubrics</b>, <b>Grading</b> and <b>Question banks</b>: resources for courses in this account and its sub-accounts. See '+L('a-rubrics')+', '+L('a-outcomes')+', '+L('a-question-banks')+', '+L('a-grading-schemes')+' and '+L('a-grading-periods')+'.',
 '<b>Sub-accounts</b>: the account structure.',
 '<b>Account Calendars</b>: calendars users can add.',
 '<b>Themes</b>: colours and logos.',
 '<b>Analytics Hub</b> and <b>Billing &amp; Upgrades</b>.',
 '<b>Admin tools</b>: restore deleted content and search logs.',
 '<b>ePortfolio Moderation</b> and <b>Settings</b>.'])}
${note('Your menu may be shorter','Links appear only if your role allows them and the feature is turned on.')}`);

A('Courses','a-find-courses','Find courses',
'Search every course in the account by name or teacher, and filter the list.',
'find courses search filter term teacher blueprint public',
()=>`
${fig('a_courses','Courses in an account.')}
${steps(['Select <b>Courses</b> in the account menu.','Choose a term from <b>Filter by term</b>.','Choose whether to search by course or teacher, then type in <b>Search courses...</b>','Tick <b>Hide courses without students</b>, <b>Show only blueprint courses</b> or <b>Show only public courses</b> to narrow the list.','Select a course name to open it. The icons at the end of each row add people, open statistics and open settings.'])}`);

A('Courses','a-create-course','Create a course',
'Create an empty course in the right sub-account and term.',
'create course new course add course reference code term',
()=>`
${pre('You need permission to add courses in the account or sub-account. If you do not see <b>+ Course</b>, contact your main administrator.')}
${fig('a_add_course','Add a new course.')}
${steps(['On <b>Courses</b>, select <b>+ Course</b>.','Enter the <b>Course name</b> and a <b>Reference code</b>.','Choose the <b>Sub account</b> and <b>Enrolment term</b>.','Select <b>Add course</b>. Then open the course and add teachers and content.'])}
${tip('Templates and blueprints','In a course\'s Settings you can turn on <b>Enable course as a Course Template</b> or <b>Enable course as a blueprint course</b>, if these features are available to you. A blueprint course sends its content to the courses linked to it.')}`);

A('Courses','a-sub-accounts','Manage sub-accounts',
'Add, rename and remove sub-accounts, and what happens to their courses.',
'sub-accounts subaccount department campus structure',
()=>`
${fig('a_sub','Sub-accounts.')}
${H('Add or rename')}
${steps(['Select <b>Sub-accounts</b>.','Select <b>+</b> next to an account to add a sub-account under it.','Select the pencil to rename an account.','Select a sub-account\'s name to manage its courses, people, settings and theme.'])}
${H('Delete a sub-account')}
${warn('Before you delete','A sub-account can only be deleted once it has no courses or sub-accounts of its own. Move its courses to another sub-account first, and check which admins, settings, themes and shared resources belong to it, because these go with it.')}
${steps(['Move or remove the sub-account\'s courses and child sub-accounts.','Select the bin next to the sub-account and confirm.'])}`);

A('Courses','a-restore','Restore a deleted course',
'Bring back a course that was deleted by mistake.',
'restore deleted course admin tools undelete',
()=>`
${fig('a_tools','Admin tools, Restore Content.')}
${steps(['Select <b>Admin tools</b>.','On <b>Restore Content</b>, choose the type to restore, for example a course.','Enter the course ID (the number in the course\'s web address) and search.','Restore the course from the result.'])}`);

A('Users','a-find-users','Find people and view their details',
'Search the people in your account and open their profiles.',
'people users search user profile login enrolments',
()=>`
${fig('a_people','People in an account.')}
${steps(['Select <b>People</b>.','Filter by role, or type in <b>Search people...</b> to search by name, email or ID.','Select a name to open their profile.'])}
${fig('a_user','A user profile.')}
${P('The profile shows <b>Name and Email</b> (with an <b>Edit</b> link), <b>Login information</b>, <b>Enrolments</b>, the courses they are in and their accounts. Use the link on the right to message them.')}
${fig('a_people_menu','More people options.')}
${P('The three dots at the top of People offer <b>Manage profile pictures</b> and <b>View user groups</b>.')}`);

A('Users','a-enrol','Enrol people in a course',
'Add people to a course from inside the course.',
'enrol enroll add people course student teacher',
()=>`
${fig('t_add_people','The Add people window inside a course.')}
${steps(['Find the course under <b>Courses</b> and open it, or select the add people icon on its row.','In the course, select <b>People</b>, then <b>+ People</b>.','Add people by email address, login ID or SIS ID, choose their role and section, and select <b>Next</b> to confirm.'])}
${note('Bulk enrolment','To enrol whole cohorts from a spreadsheet or a student information system such as ReachSIS, contact ReachLMS to confirm what is set up for your institution.')}`);

A('Roles & permissions','a-permissions','Manage roles and permissions',
'Decide what students, teachers, TAs, designers, observers and admins can do.',
'permissions roles course roles account roles add role enable disable lock inherit',
()=>`
${pre('Check which account is selected at the top of the page. Changes apply to that account and, unless a sub-account has its own setting, to the sub-accounts below it.')}
${fig('a_perm','Permissions.')}
${steps(['Select <b>Permissions</b>.','Choose <b>Course roles</b> or <b>Account roles</b>.','Use <b>Search permissions</b> or the role filter to find what you need.','Select the icon under a role to change it.'])}
${fig('a_perm_toggle','Changing a permission.')}
${P('Choose <b>Enable</b>, <b>Disable</b>, <b>Lock</b> or <b>Use default</b>.')}
${ul(['A setting you change here is inherited by sub-accounts, unless a sub-account has changed it for itself.','<b>Lock</b> stops sub-accounts from changing the setting.','<b>Use default</b> goes back to the setting inherited from the account above.'])}
${warn('Changes apply widely','A change can affect everyone with that role in every course in this account and its sub-accounts. Test the change with someone who has that role before you rely on it.')}
${H('Add a role')}
${fig('a_perm_add','New course role.')}
${steps(['Select <b>+ Add role</b>.','Enter a <b>Role name</b> and choose the <b>Base type</b> it is built on.','Select <b>Save</b>, then set its permissions.'])}`);

A('Roles & permissions','a-admins','Add account admins',
'Give someone admin access to this account, or remove it.',
'account admins add admin remove admin',
()=>`
${pre('An admin added here can manage this account and every sub-account below it, within the limits of their admin role. Check you are in the right account before you add anyone.')}
${fig('a_settings_admins','Settings, Admins tab.')}
${steps(['Select <b>Settings</b>, then the <b>Admins</b> tab.','Select <b>+ Account admins</b>, choose the role and enter the person\'s login or email.','Confirm to add them.'])}
${H('Remove an admin')}
${steps(['Select the <b>x</b> next to their name and confirm.'])}
${note('Removing access','The person loses admin access to this account straight away. Their course enrolments are not affected. Make sure another admin remains on the account.')}`);

A('Settings & branding','a-settings','Change account settings',
'Name, language, due time, access restrictions and more.',
'account settings name language default due time restrict students lock sub-accounts',
()=>`
${fig('a_settings','Account settings.')}
${steps(['Select <b>Settings</b>.','On the <b>Settings</b> tab, change the <b>Account name</b>, <b>Default language</b> and <b>Default Due Time</b>.','Tick <b>Restrict students from accessing courses before start date</b> or <b>after end date</b> if needed. Tick <b>Lock this setting for sub-accounts and courses</b> to stop them being changed lower down.','Select <b>Update settings</b> at the bottom.'])}
${P('The other tabs are <b>Quotas</b>, <b>Admins</b>, <b>Announcements</b>, <b>Reports</b>, <b>Apps</b> and <b>Feature options</b>.')}`);

A('Settings & branding','a-quotas','Set storage quotas',
'Set how much file storage courses and groups get.',
'quotas storage course quota group quota megabytes',
()=>`
${fig('a_settings_quotas','Settings, Quotas tab.')}
${steps(['Select <b>Settings</b>, then <b>Quotas</b>.','Under <b>Default account quotas</b>, set the <b>Course quota</b> and <b>Group Quota</b> in megabytes and select <b>Update</b>.','To change one course or group, use <b>Manually settable quotas</b>: choose course or group, enter its ID, select <b>Find</b> and set the quota.'])}`);

A('Settings & branding','a-global-announcement','Show an announcement to everyone',
'Post a message that appears for every user in the account.',
'global announcements account announcement all users banner',
()=>`
${fig('a_settings_announcements','Settings, Announcements tab.')}
${steps(['Select <b>Settings</b>, then <b>Announcements</b>.','Select <b>+ New announcement</b>.','Write the title and message, choose who should see it and set the start and end dates.','Save the announcement.'])}`);

A('Settings & branding','a-features','Turn features on or off',
'Feature options control optional features for the account and its courses.',
'feature options features enable disable',
()=>`
${fig('a_settings_features','Settings, Feature options tab.')}
${steps(['Select <b>Settings</b>, then <b>Feature options</b>.','Find the feature in the <b>Account</b> or <b>Course</b> list. Select its name to read what it does.','Use the control under <b>State</b> to turn it on or off. The lock icon shows whether sub-accounts and courses can change it.'])}
${note('Not every feature can be changed here','Some features are controlled by ReachLMS or by the account above yours. If a feature is missing or locked, contact your main administrator.')}`);

A('Settings & branding','a-themes','Brand ReachLMS with a theme',
'Set your colours and logos.',
'themes theme editor branding logo colours',
()=>`
${fig('a_themes','Themes.')}
${steps(['Select <b>Themes</b>.','Select <b>+ Theme</b> and choose a template, or select <b>Open in theme editor</b> on your current theme.','Change the colours, logos and images, then preview, save and apply the theme.'])}
${note('Your own domain and app','Running ReachLMS on your own domain, and a white-label mobile app with your name and logo, depend on your plan. The white-label app is a paid add-on. Contact ReachLMS for details.')}`);

A('Settings & branding','a-calendars','Share account calendars',
'Let users add an institution calendar to their own calendar.',
'account calendars institution calendar subscribe visibility',
()=>`
${fig('a_cal','Account Calendar Visibility.')}
${steps(['Select <b>Account Calendars</b>.','Tick the accounts whose calendars users should be able to see.','Choose how users subscribe, for example <b>Manual subscribe</b>.','Select <b>Apply Changes</b>.'])}
${note('If this option is unavailable','Account Calendars depends on your admin role and account settings. Contact your main administrator.')}`);

A('Shared resources','a-rubrics','Create account rubrics',
'Make rubrics once so teachers in this account can reuse them.',
'account rubrics shared rubric reuse',
()=>`
${fig('a_rubrics','Account rubrics.')}
${steps(['Select <b>Rubrics</b> in the account menu.','Select <b>+ Add rubric</b>, add the title and criteria, and save it.'])}
${P('Teachers in courses in this account and its sub-accounts can then attach it with <b>Find another rubric</b>. See '+L('f-rubrics')+'.')}
${note('Scope','A rubric made in a sub-account is only available to courses in that sub-account and below.')}`);

A('Shared resources','a-outcomes','Create account outcomes',
'Add learning outcomes once so teachers can use them in their courses.',
'account outcomes learning outcomes import find shared',
()=>`
${fig('a_outcomes','Account outcomes.')}
${steps(['Select <b>Outcomes</b> in the account menu.','Add outcomes with <b>+ Outcome</b>, load them from a file with <b>Import</b>, or select <b>Find</b> to use outcomes from a higher account.','Use groups to organise them.'])}
${P('Teachers in this account and its sub-accounts can then add the outcomes to their courses and rubrics.')}`);

A('Shared resources','a-question-banks','Create account question banks',
'Hold quiz questions at account level so teachers can draw on them.',
'account question banks quiz questions shared classic quizzes',
()=>`
${applies('Classic Quizzes in ReachLMS')}
${fig('a_qb','Account question banks.')}
${steps(['Select <b>Question banks</b> in the account menu.','Select <b>+ Add question bank</b>, name it and add questions.'])}
${P('Teachers in courses in this account can then use <b>Find questions</b> when building a quiz. See '+L('f-quiz-questions')+'.')}`);

A('Shared resources','a-grading-schemes','Set up account grading schemes',
'Create letter grade scales that courses in this account can use.',
'grading schemes letter grades account grading scale',
()=>`
${fig('a_grading_schemes','Grading schemes.')}
${steps(['Select <b>Grading</b> in the account menu, then the <b>Grading schemes</b> tab.','Add a scheme, enter each letter grade and its lowest percentage, and save it.'])}
${P('Teachers can then choose the scheme in course Settings. See '+L('f-grading-scheme')+'.')}`);

A('Shared resources','a-grading-periods','Set up grading periods',
'Split a term into grading windows, such as quarters or marking periods.',
'grading periods marking periods terms enrolment terms',
()=>`
${fig('a_grading','Grading, Grading Periods tab.')}
${steps(['Select <b>Grading</b> in the account menu. <b>Grading Periods</b> is the first tab.','Use <b>All terms</b> to filter, or search for a grading period.','Create a set of grading periods, add the periods with their dates, and attach the set to the enrolment terms that should use it.'])}
${note('Grading periods and enrolment terms are different','An enrolment term controls when people can take part in a course. A grading period controls which window a grade counts in. Grading periods are set up on the main account. If you cannot create them, contact your main administrator.')}`);

A('Reports & logs','a-statistics','View account statistics',
'See recent courses and recent logins.',
'account statistics recently created courses recently logged in users',
()=>`
${fig('a_stats','Account statistics.')}
${P('Select <b>Statistics</b> to see <b>Recently created courses</b>, <b>Recently started courses</b>, <b>Recently ended courses</b> and <b>Recently logged-in users</b>.')}`);

A('Reports & logs','a-analytics','Use the Analytics Hub',
'Open the Analytics Hub to see at-risk students, course effectiveness and assessment results across your account, and drill into one student.',
'analytics hub suite at risk engagement course effectiveness assessment results readiness csv student details',
()=>`
${pre('The Analytics Hub is part of the ReachLMS analytics extensions included in your plan. If your account is not entitled to it, the link does not appear. It shows data for the account you open and all its sub-accounts.')}
${H('Open the Analytics Hub')}
${fig('a_analytics_nav','Analytics Hub in the account menu.')}
${steps(['Select <b>Admin</b> in Global Navigation, then choose your account.','Select <b>Analytics Hub</b> in the account menu. In some sub-accounts the link is called <b>Analytics</b> and sits just above <b>Settings</b>.','Choose a tab: <b>Student Dashboard</b>, <b>Course Effectiveness</b> or <b>Assessment Results</b>.'])}
${H('Student Dashboard')}
${fig('a_analytics_students','The Student Dashboard tab.')}
${ul(['<b>At-Risk Students (&lt;60%)</b>: students whose average grade is under 60%.','<b>Avg. Subaccount Grade</b>: the average grade across the students shown.','<b>No Activity (30 Days)</b>: students who have not been active in the last 30 days.','<b>Avg. Interaction (Days)</b>: on average, how many days ago students last interacted with a course.','<b>Grade Averages for Enrolled Students</b> shows how many students fall into each 10% band, and <b>Submissions by Status</b> splits submissions into on time, late and missing.','The <b>Student Details Directory</b> lists each student with their courses, average score, on-time, late and missing work, last login and last interaction. Select <b>View Details</b> to open the student, or <b>View Profile</b> for their user profile.'])}
${H('Course Effectiveness')}
${fig('a_analytics_courses','The Course Effectiveness tab.')}
${ul(['The summary cards count active students and enrolments, published courses, assessment items by type, submissions in the last 30 days and missing submissions.','<b>Course Readiness</b> and <b>Readiness Breakdown</b> show how many courses are ready or not ready.','<b>Top 10 Courses by Avg. Grade</b> compares the courses with the highest average grades.','The <b>Course Directory and Snapshot</b> lists each course with its students, average grade, passing and at-risk counts, modules, assessment items, activity in the last 30 days and when it was last active. Select <b>View</b> to open the course.'])}
${H('Assessment Results')}
${fig('a_analytics_assess','The Assessment Results tab.')}
${ul(['<b>Published Assignments</b> and <b>Avg. Assignment Score</b> across the account.','<b>High Failure Rate (&lt;60%)</b>: assignments where the average score is under 60%.','<b>Missing Submission Rate</b>: the share of expected submissions that are missing.','<b>Assignments Needing Attention</b> and <b>Assignment Score Distribution</b> chart the assignments with the lowest scores and how scores are spread.','The <b>Assignment Results Directory</b> lists each assignment with its course, average score, submitted, missing and late counts and points.'])}
${H('Look at one student')}
${fig('a_analytics_student','A student\'s details page.')}
${steps(['On the Student Dashboard, select <b>View Details</b> next to a student.','Check the summary: active enrolments, assessment items, submitted or graded, missing, late and average score.','Under <b>Course Enrolments</b>, see each course, its status and the student\'s last activity.','Under <b>Assessment Progress</b>, see every assessment with its status and score.','Select <b>Download CSV</b> to save the student\'s data, or <b>Back to Analytics Hub</b> to return.'])}
${note('Use the figures with care','The page is marked <b>Admin only</b>. Share student data only with staff who need it. A flag is a prompt to follow up; it does not explain a student\'s results. Activity from a course downloaded in the mobile app may not show until the student reconnects.')}`);

A('Reports & logs','a-reports','Run account reports',
'Download reports such as last user access, grade exports and provisioning.',
'reports account reports last user access grade export provisioning csv',
()=>`
${fig('a_settings_reports','Settings, Reports tab.')}
${steps(['Select <b>Settings</b>, then <b>Reports</b>.','Find the report you need and select <b>Configure...</b> to choose its options, or <b>Run report</b> where it can run straight away.','You will be notified when the report is ready to download.'])}
${P('Useful reports include <b>Last User Access</b>, <b>Grade export</b>, <b>Provisioning</b>, <b>Recently deleted courses</b> and <b>Course storage</b>.')}`);

A('Reports & logs','a-logs','Search the logs',
'Look up logins, grade changes and course activity.',
'logs logging admin tools login grade change course activity audit',
()=>`
${fig('a_logging','Admin tools, Logging.')}
${steps(['Select <b>Admin tools</b>, then <b>Logging</b>.','Choose a log type.','Enter the user, course or dates you want to search, then search.'])}`);

A('Plans & extras','a-plans','ReachLMS tools and integrations',
'The ReachLMS tools you may have, and where to check what your plan includes.',
'mobile app white label logos everyword annotation analytics reachsis sso lti plans billing offline',
()=>`
${fig('w_mobile_app','The ReachLMS mobile app.')}
${ul(['<b>Mobile app</b> for iOS and Android. Students can download courses to study offline and save data, read messages in the Inbox and get push notifications. A white-label app with your own name and logo is a paid add-on. See '+L('s-mobile')+'.','<b>Integrated Assignment Annotation</b>. See '+L('f-annotation')+'.','<b>Analytics Hub</b>. See '+L('a-analytics')+'.','<b>Logos Library Access Manager</b> and <b>EVERYWORD</b>: on the Premium and Dedicated plans. EVERYWORD access lasts 9 months. See '+L('s-logos')+'.','<b>ReachSIS</b> student information system integration.','<b>Single sign-on</b> and LTI apps. Which tools can be connected, and any third-party licences, are confirmed during setup.'])}
${fig('w_logos','The Logos Library Access Manager.')}
${P('Which of these your institution has depends on your plan and agreement. Compare plans on the <a href="https://www.reachlms.com/pricing/">ReachLMS pricing page</a>, select <b>Billing &amp; Upgrades</b> in the account menu, or contact ReachLMS.')}`);

})();
