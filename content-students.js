/* ReachLMS Guides: student content */
(function(){
const {art,P,H,steps,fig,tip,note,warn,ul,ok,pre,applies,L} = window.RL;
const S = (cat, id, t, s, kw, body) => art('student', cat, id, t, s, kw, body);

S('Getting started','s-login','Log in and reset your password',
'Sign in with the email address and password your institution gave you, and reset your password if you forget it.',
'sign in login log in password forgot reset stay signed in sso',
()=>`
${fig('s_login','The ReachLMS sign-in page.')}
${H('Sign in')}
${steps([
 'Open the ReachLMS web address your institution sent you, for example <b>app.reachlms.com</b> or <b>yourschool.reachlms.com</b>. Bookmark it so it is easy to find next time.',
 'Type your email address in <b>Email</b> and your password in <b>Password</b>.',
 'Tick <b>Stay signed in</b> only if you are on your own computer or phone.',
 'Select <b>Log In</b>.'])}
${ok('Your Dashboard opens and your name appears under Account in Global Navigation.')}
${H('Reset your password')}
${steps([
 'On the sign-in page, select <b>Forgot Password?</b>',
 'Enter the email address you sign in with and request a new password.',
 'Open the email ReachLMS sends you and follow the link to choose a new password. If it has not arrived after a few minutes, check your spam or junk folder.'])}
${note('If your institution uses its own sign-in','Some institutions sign you in through their own account system. If so, reset your password there or contact your institution\'s support team.')}
${tip('On a shared computer?','Leave <b>Stay signed in</b> unticked. When you finish, select <b>Account</b> in Global Navigation and then <b>Log out</b>.')}`);

S('Getting started','s-dashboard','Find your way around the Dashboard',
'The Dashboard is the first page you see. It shows your courses, what needs doing and what is due soon.',
'dashboard home course cards to do coming up view grades',
()=>`
${fig('t_dashboard','The Dashboard, shown here for an instructor. As a student you see the same course cards, To do and Coming up, without the Admin link, the Published and Unpublished course headings or items to grade.')}
${H('What you can do here')}
${ul([
 'Select a <b>course card</b> to open that course. The icons along the bottom of a card take you to that course\'s announcements, assignments, discussions or files. A number appears on an icon when something is new.',
 '<b>To do</b> lists work that needs your attention. Select the <b>x</b> beside an item to hide it.',
 '<b>Coming up</b> lists your next due dates and events. Select <b>View calendar</b> to see them on the calendar.',
 'Select <b>View Grades</b> to see your current grade in each course.'])}
${H('Change the Dashboard view')}
${fig('t_dash_options','The Dashboard options menu.')}
${steps(['Select the three dots at the top right of the Dashboard.','Choose <b>Card View</b> to see course cards, or <b>Recent activity</b> to see recent updates from all your courses.','Select <b>Colour overlay</b> to turn the coloured tint on course cards on or off.'])}`);

S('Getting started','s-card','Give a course card a colour or nickname',
'Change a course card\'s colour or give it a shorter name. Only you see these changes.',
'course card colour color nickname rename move dashboard',
()=>`
${fig('t_card_menu','The options on a course card.')}
${steps([
 'On the Dashboard, select the three dots in the top right corner of a course card.',
 'On the <b>Colour</b> tab, pick a colour or type a colour code.',
 'In <b>Nickname</b>, type a shorter name, for example "Leadership".',
 'Select <b>Apply</b>.'])}
${P('The <b>Move</b> tab lets you move the card left or right. You can also drag cards into a new order.')}
${note('Who sees it?','The colour and nickname only change on your own Dashboard and calendar. Your instructor and classmates still see the original course name.')}`);

S('Getting started','s-global-nav','Use Global Navigation',
'Global Navigation is the main menu on the left of every page. This is what each part does.',
'global navigation main menu account courses calendar inbox help tray log out',
()=>`
${fig('s_courses_tray','Global Navigation, with Courses open. This is a student view.')}
${ul([
 '<b>Account</b> opens your account links, such as <b>Notifications</b> and <b>Profile</b>, your accessibility settings and <b>Log out</b>. Your institution decides which links you see.',
 '<b>Dashboard</b> takes you back to your home page.',
 '<b>Courses</b> lists your current courses, with a link to <b>All courses</b>.',
 '<b>Calendar</b> shows due dates and events from all your courses.',
 '<b>Inbox</b> is where you send and receive messages.',
 '<b>Help</b> shows the support options your institution has set up.'])}
${fig('s_account_tray','The Account menu, as a student sees it.')}
${tip('Need more room?','Select the arrow at the bottom of Global Navigation to shrink it to icons only.')}`);

S('Getting started','s-all-courses','Find all your courses',
'All courses lists the courses you are enrolled in, including ones you cannot open yet.',
'all courses favourite star missing course past current future unpublished',
()=>`
${fig('t_courses_list','The All courses page.')}
${steps([
 'Select <b>Courses</b> in Global Navigation, then <b>All courses</b>.',
 'Each row shows the course, its nickname, term, your role and whether it is published. An unpublished course can appear in the list without a link you can open.',
 'To show an active course on your Dashboard, select the star in the <b>Favourite</b> column. Select it again to remove it. Courses that are not yet open, or have ended, may not have a star.'])}
${note('Course missing or will not open?','A course needs three things before you can open it: your enrolment, the course being published, and its access dates. If any of these is not in place, contact your institution.')}`);

S('Getting started','s-course-nav','Move around inside a course',
'Each course has its own menu and home page. Most courses are set out in modules that you work through in order.',
'course menu course navigation home modules course home page',
()=>`
${fig('s_course_home','A course home page as a student sees it.')}
${P('The course menu on the left changes from course to course, depending on what your instructor uses. Common links are <b>Home</b>, <b>Announcements</b>, <b>Assignments</b>, <b>Discussions</b>, <b>Grades</b>, <b>People</b>, <b>Syllabus</b>, <b>Quizzes</b> and <b>Modules</b>.')}
${ul([
 'Start with <b>Modules</b> if you are not sure where to begin.',
 'On the right you will find <b>View Course Stream</b>, <b>View Course Calendar</b> and <b>View Course Notifications</b>, plus your <b>To do</b> list for this course.',
 'Select the three lines next to the course name to hide or show the course menu.'])}
${tip('Use Next and Previous','At the bottom of most course pages there are <b>Next</b> and <b>Previous</b> buttons. They take you through the course in the order your instructor set up.')}`);

S('Getting started','s-profile','Change your profile and settings',
'Update your display name, profile picture, language and time zone from your account.',
'profile settings display name picture avatar time zone language',
()=>`
${fig('s_account_tray','The Account menu, as a student sees it.')}
${steps([
 'Select <b>Account</b> in Global Navigation.',
 'Select <b>Profile</b> to see how others see you. If your institution allows it, you can edit your profile and add a picture there.',
 'If your Account menu has <b>Settings</b>, select it to change your display name, language and time zone, then save.'])}
${note('If you cannot change something','Your institution decides which details you can edit. If an option is missing or greyed out, contact your institution.')}
${warn('Check your time zone','Due dates and times show in the time zone on your account. If you study in a different country from your institution, set your own time zone so deadlines show correctly.')}`);

S('Getting started','s-notifications','Choose which notifications you get',
'Decide which updates you are told about and how often, for all courses or for one course.',
'notifications email alerts notify immediately daily summary weekly summary off',
()=>`
${H('For all your courses')}
${steps(['Select <b>Account</b>, then <b>Notifications</b>.','Each row is a type of update, such as due dates, grading or announcements.','For each one, choose <b>Notify immediately</b>, <b>Daily summary</b>, <b>Weekly summary</b> or <b>Notifications off</b>. Your choices save straight away.'])}
${H('For one course')}
${fig('t_course_notif','Course Notification Settings.')}
${steps(['Open the course and select <b>View Course Notifications</b> on the right of the Home page.','Use the switch at the top to turn notifications for the course on or off.','To change a single type of update for this course only, select its icon and pick a new option.'])}
${tip('A sensible starting point','Announcements and Inbox messages: notify immediately. Grading and due dates: daily summary. Discussions: weekly summary.')}`);

S('Getting started','s-mobile','Use the ReachLMS mobile app',
'Study on your phone or tablet, download courses to work through offline, read messages and get notifications.',
'mobile app phone tablet ios android offline download save data push notifications inbox messages',
()=>`
${fig('w_mobile_app','The ReachLMS app: your courses, an assignment and the submission screen.')}
${H('Get started')}
${steps(['Install the ReachLMS app from the <a href="https://play.google.com/store/apps/details?id=com.reachlms.mobile">Google Play Store</a> or the App Store.','Open the app and sign in with the same details you use on the web.','Allow notifications when the app asks, so you hear about new grades, announcements and due dates straight away.','Your courses appear under <b>Your Courses</b>. Tap a course to open its modules, assignments and quizzes.'])}
${H('Download a course to study offline')}
${P('You can download a course while you have Wi-Fi, then read and work through it without a connection. This saves mobile data and is useful where the signal is poor.')}
${steps(['Connect to Wi-Fi.','On <b>Your Courses</b>, tap the download icon (the arrow in a circle) on the course card.','Wait for the download to finish before you go offline.'])}
${note('When you are back online','Connect again to send work you have finished, and to pick up new content, messages and grades. Download the course again if your instructor adds new material.')}
${H('Messages and notifications')}
${fig('w_mobile_inbox','The Inbox in the app, with All and Unread filters.')}
${ul(['Tap <b>Inbox</b> to read your messages and updates about your work, such as missing submissions and new assignments. Use <b>All</b> and <b>Unread</b> to filter.','Push notifications arrive on your phone even when the app is closed. To change which ones you get, see '+L('s-notifications')+'.'])}
${H('Hand in work')}
${fig('w_mobile_submit','Submitting an assignment in the app: Text Entry or File Upload.')}
${steps(['Open the assignment and read the instructions, due date and attempts.','Choose <b>Text Entry</b> to type your answer, or <b>File Upload</b> and then <b>Choose File</b>.','Add a comment if you want to, then tap <b>Submit Assignment</b> (or <b>Upload File</b>).'])}`);

S('Getting started','s-accessibility','Turn on high contrast or a dyslexia friendly font',
'Two settings in the Account menu make ReachLMS easier to read.',
'accessibility high contrast dyslexia font screen reader readability',
()=>`
${fig('s_account_tray','Accessibility Settings in the Account menu.')}
${steps(['Select <b>Account</b> in Global Navigation.','Under <b>Accessibility Settings</b>, turn on <b>Use High Contrast UI</b>, <b>Use a Dyslexia Friendly Font</b>, or both.'])}
${ok('The page changes straight away.')}
${tip('Make text bigger','Use your browser zoom (Ctrl and + on Windows, Cmd and + on a Mac). ReachLMS pages resize to fit.')}`);

S('Course content','s-modules','Work through modules',
'Modules show you what to do and in what order. Some items only open after you finish earlier ones.',
'modules weeks units requirements locked prerequisites progress',
()=>`
${fig('s_modules','Modules as a student sees them.')}
${steps(['Select <b>Modules</b> in the course menu.','Open the first item you have not finished.','When you are done, select <b>Next</b> at the bottom of the page to go to the next item.'])}
${H('What you might see')}
${ul([
 'The due date and points for an item are shown under its name.',
 'Some items have a requirement, such as viewing the item or submitting it. A tick appears once you have done it.',
 'A lock means the module opens on a set date, or after you finish an earlier module.',
 'Select <b>Collapse all</b> to fold every module up, then open the one you need.'])}`);

S('Course content','s-pages-files','Open course pages and files',
'Readings, instructions and links are usually on pages inside your modules.',
'pages files readings pdf download',
()=>`
${fig('s_page_view','A course page, as a student sees it.')}
${steps(['Open the page from <b>Modules</b>.','Read the page. Links to files open a preview.','To keep a copy of a file, open it and download it.','Select <b>Next</b> to go to the next item in the module.'])}
${P('To see a file you submitted again, open the assignment and select <b>Submission details</b>.')}`);

S('Course content','s-syllabus','Read the syllabus',
'The Syllabus page explains how the course works. It can also list dated work and events.',
'syllabus course summary grading weights outline',
()=>`
${fig('s_syllabus','The Syllabus page.')}
${ul([
 'The top of the page is written by your instructor: how the course works, expectations and grading.',
 'If your instructor shows <b>Course summary</b>, it lists assignments and calendar events with their dates, and some to-do items. Items without a date appear separately.',
 'If the course is weighted, <b>Assignments are weighted by group</b> shows how much each group counts towards your total.'])}
${note('Not everything is listed','Course summary is not a complete list of every activity. Check <b>Modules</b> as well.')}`);

S('Course content','s-logos','Use the Logos Library and EVERYWORD',
'If your institution provides them, you can book time in the Logos library and read Scripture with outlines and commentary in EVERYWORD.',
'logos library faithlife everyword bible commentary book booking',
()=>`
${pre('The Logos Library and EVERYWORD are available to institutions on the ReachLMS Premium and Dedicated plans. If you cannot find them, ask your instructor.')}
${fig('w_logos','The Logos Library Access Manager.')}
${H('Book a day in the Logos library')}
${steps(['Open the Logos Library Access Manager from the link your institution provides.','Under <b>Connect your Faithlife account</b>, select <b>Connect Faithlife</b> and sign in with the Faithlife account you use with Logos. Booking a date only reserves a place; connecting your account is what gives you access to the resources.','Under <b>Available dates</b>, select a date to place a booking.'])}
${ok('Your booking appears under <b>Your bookings</b>, which also shows how many bookings you have used.')}
${H('EVERYWORD')}
${fig('w_everyword','EVERYWORD on a tablet and phone.')}
${P('EVERYWORD shows Scripture alongside outlines and commentary. Your access lasts 9 months from when it starts. Your institution will tell you how to get access.')}`);

S('Assignments & submissions','s-assignment-details','Read an assignment before you start',
'Each assignment shows the due date, points, how you can submit and the instructions.',
'assignment details due points submitting instructions rubric start assignment',
()=>`
${fig('s_assignment_start','An assignment you have not started yet.')}
${ul([
 '<b>Due</b> is the deadline, shown in your time zone.',
 '<b>Points</b> is what the assignment is worth.',
 '<b>Submitting</b> tells you how you can hand it in, for example a file upload, a text entry box or a website URL.',
 'If there is a rubric, it appears under the instructions. Read it before you start.'])}
${P('When you are ready, select <b>Start Assignment</b>.')}`);

S('Assignments & submissions','s-submit-file','Submit a file',
'Upload a document, PDF or other file as your assignment.',
'submit upload file document pdf word hand in',
()=>`
${pre('Check the assignment\'s <b>Submitting</b> line to see which file types are accepted, and check that the assignment is still open.')}
${fig('s_submit_upload','The File upload tab.')}
${steps(['Open the assignment and select <b>Start Assignment</b>.','Make sure the <b>File upload</b> tab is selected.','Drag your file into the box, or select <b>Choose a file to upload</b>. You can also select <b>Click here to find a file you\'ve already uploaded</b>, or <b>Use Webcam</b> to take a photo.','To hand in more than one file, select <b>Add another file</b>.','Add a comment for your instructor if you want to.','Select <b>Submit assignment</b>.'])}
${ok('The page shows <b>Submitted!</b> with the date and time. See '+L('s-confirm')+'.')}
${tip('Name your files clearly','For example, Surname_ReflectionPaper.pdf. Save as PDF if the layout must look exactly right.')}`);

S('Assignments & submissions','s-submit-text','Submit using the text box',
'Type or paste your answer straight into ReachLMS.',
'text entry type paste answer online text',
()=>`
${fig('s_submit_text','The Text entry tab.')}
${steps(['Open the assignment and select <b>Start Assignment</b>. If you have submitted before, select <b>New Attempt</b>.','Select the <b>Text entry</b> tab.','Type or paste your answer. The word count updates at the bottom of the editor.','Add a comment for your instructor if you want to.','Select <b>Submit assignment</b>.'])}
${ok('The page shows <b>Submitted!</b> with the date and time.')}
${tip('Keep a copy of long answers','For long answers, keep a separate copy before submitting. Your work is only handed in when you select <b>Submit assignment</b> and see the confirmation.')}`);

S('Assignments & submissions','s-submit-url','Submit a website link',
'Some assignments ask you to hand in a link to a website or online document.',
'website url link submit online document sharing',
()=>`
${fig('s_submit_url','The Website URL tab.')}
${steps(['Open the assignment and select <b>Start Assignment</b>.','Select the <b>Website URL</b> tab.','Paste the full web address, starting with https://','Add a comment if you want to, then select <b>Submit assignment</b>.'])}
${note('Make sure your instructor can open it','Give your instructor permission to open the link using your institution\'s approved sharing settings, and check the right account has access before you submit. Do not make personal or confidential work public.')}`);

S('Assignments & submissions','s-confirm','Check or resubmit an assignment',
'Make sure your submission went through, and hand in a new version if your instructor allows it.',
'submitted confirmation new attempt resubmit check submission',
()=>`
${fig('s_submitted','An assignment after it has been submitted.')}
${ul(['The right-hand side shows <b>Submitted!</b> with the date and time.','Select <b>Submission details</b> to see what you handed in, your grade and any comments.','Your file is listed under the date, so you can download it again.'])}
${H('Submit a new version')}
${steps(['If your instructor allows another attempt, open the assignment and select <b>New Attempt</b>.','Submit in the same way as before.'])}
${note('No New Attempt button?','Your instructor may have limited the number of attempts, or the assignment may have closed.')}`);

S('Discussions','s-discussion-post','Post and reply in a discussion',
'Share your thoughts on the topic and respond to your classmates.',
'discussion post reply respond forum thread',
()=>`
${fig('s_discussion','A discussion.')}
${steps(['Open the discussion from <b>Modules</b> or <b>Discussions</b>.','Read the topic and check the due date and points.','Select <b>Reply</b> under the topic.','Write your post and select <b>Reply</b> to post it.','To answer a classmate, select <b>Reply</b> under their post.'])}
${fig('s_disc_reply','Writing a reply.')}
${note('Can\'t see other posts?','Some discussions only show other replies after you post your own.')}`);

S('Discussions','s-discussion-manage','Edit and find discussion posts',
'Edit your post, quote someone, mark posts as read and find posts quickly.',
'edit delete quote reply mark as read unread search filter sort split screen expand threads',
()=>`
${fig('s_disc_post_menu','The options menu on a post.')}
${P('Select the three dots on a post to see these options:')}
${ul(['<b>Mark as unread</b>, <b>Mark Thread as Read</b> or <b>Mark Thread as Unread</b>.','<b>Go to topic</b> jumps back to the top.','<b>Edit</b> or <b>Delete</b> your own post, if your instructor allows it.','<b>Quote Reply</b> replies with part of the post quoted.'])}
${H('Find posts')}
${ul(['Use <b>Search entries or author...</b> at the top.','Use the filter to show <b>All</b> or only unread posts, and choose <b>Newest First</b> or oldest first.','<b>Expand Threads</b> opens every reply. <b>View Split Screen</b> shows replies beside the topic.'])}`);

S('Quizzes','s-quiz-take','Take a quiz',
'Check the details first, then answer the questions and submit.',
'quiz take test exam timer flag questions submit until closing time',
()=>`
${applies('Classic Quizzes in ReachLMS')}
${fig('s_quiz_take','Taking a quiz.')}
${steps(['Open the quiz and read the instructions, due date, time limit and allowed attempts. Check when the quiz closes.','Select <b>Take the quiz</b> (or <b>Take the quiz again</b> for another attempt).','Answer each question. Your answers save as you go.','To come back to a question, select the flag next to it. Flagged questions are marked in the <b>Questions</b> list on the right.','Select <b>Submit quiz</b> when you are finished.'])}
${ok('The quiz page shows your attempt in <b>Attempt history</b>.')}
${warn('Before you start','Use a reliable connection and keep only one quiz tab open. If there is a time limit, the timer keeps running even if you close the page. The quiz also ends at its closing time, even if you have time left.')}
${note('If something goes wrong','If your connection drops or the quiz will not load, contact your instructor straight away. Tell them the quiz name, the time it happened and what you saw.')}`);

S('Quizzes','s-quiz-results','See your quiz results',
'Find your score, see past attempts and take the quiz again if you have attempts left.',
'quiz results score attempts history retake kept score',
()=>`
${applies('Classic Quizzes in ReachLMS')}
${fig('s_quiz','A quiz page after taking it.')}
${ul(['The top of the page shows the due date, points, number of questions and allowed attempts.','<b>Attempt history</b> lists each attempt, how long it took and the score. Select an attempt to look at it again, if your instructor allows it.','The right-hand side shows your current score and the score that is kept.','<b>Take the quiz again</b> appears only if you have attempts left.'])}`);

S('Grades & feedback','s-grades','Check your grades',
'The Grades page lists every graded item in a course, your scores and your total.',
'grades scores total weights arrange print',
()=>`
${fig('s_grades','The Grades page.')}
${ul(['Use <b>Arrange by</b> and <b>Apply</b> to sort by due date, title, module or assignment group.','Each row shows the due date, when you submitted, the status and your score. A dash means it has not been graded yet.','The icons beside a score open the rubric and your instructor\'s comments.','Your total is at the top right. If the course is weighted, the weights for each group are shown underneath.','Tick or untick <b>Calculate based only on graded assignments</b> to see your total with or without ungraded work counted as zero.','Select <b>Print Grades</b> to print the page.'])}
${fig('s_grades_open','Comments open in a Feedback panel.')}`);

S('Grades & feedback','s-whatif','Try a what-if grade',
'See how a different score would change your total, without changing your real grade.',
'what-if what if score predict grade total',
()=>`
${fig('s_grades_whatif','A what-if score on the Grades page.')}
${steps(['On the <b>Grades</b> page, select a score.','Type a different score and press Enter. The score shows as a what-if score and your total updates.','Select <b>Revert to actual score</b> to go back to your real grades.'])}
${note('Only you see it','What-if scores never change your real grade. <b>Show saved \'what-if\' scores</b> brings back what-if scores you entered earlier.')}`);

S('Grades & feedback','s-feedback','Read feedback and reply',
'See your grade, rubric scores, comments and any notes on your file.',
'feedback comments rubric submission details annotation reply',
()=>`
${fig('s_submission_details','Submission details.')}
${steps(['Go to <b>Grades</b> and select the assignment name, or open the assignment and select <b>Submission details</b>.','Your grade is at the top right. Select <b>Show Rubric</b> to see your score for each criterion.','Comments are on the right. To reply, type in <b>Add a comment</b> and select <b>Save</b>.'])}
${fig('s_submission_rubric','Your rubric scores.')}
${H('Notes on your file')}
${fig('w_annotation','Annotations linked to comments, where Integrated Assignment Annotation is used.')}
${P('If your institution uses Integrated Assignment Annotation, select <b>View in document</b> beside a linked comment to jump to that place in your work. Other feedback may appear as comments, rubric scores or notes on your file. If you expected feedback and cannot find it, ask your instructor.')}`);

S('Communication','s-announcements','Read announcements',
'Announcements are news and reminders from your instructor.',
'announcements news updates read',
()=>`
${fig('s_announcements','Announcements in a course.')}
${steps(['Select <b>Announcements</b> in the course menu. Unread announcements have a blue dot.','Select an announcement to read it.','Select <b>Reply</b> to respond, if your instructor allows replies.','Select <b>Mark all as read</b> to clear the unread dots.'])}`);

S('Communication','s-inbox','Send and read messages',
'Use Inbox to message your instructor or classmates privately.',
'inbox message compose send reply email instructor conversation',
()=>`
${fig('t_inbox_compose','Writing a new message. This screenshot is from an instructor account; the message window is the same for students.')}
${steps(['Select <b>Inbox</b> in Global Navigation.','Select the compose button (the pencil).','Choose the <b>Course</b>.','In <b>To</b>, start typing a name or use the address book to find people.','Add a <b>Subject</b> and your <b>Message</b>. Use the paperclip to attach a file.','Select <b>Send</b>.'])}
${H('Find and organise messages')}
${fig('t_inbox','The Inbox (instructor account shown).')}
${ul(['Use the course filter (<b>All courses</b>) and the mailbox menu (<b>Inbox</b>) to narrow down what you see, for example unread, starred, sent or archived messages.','Open a message to <b>Reply</b>, <b>Reply all</b>, <b>Archive</b> or <b>Delete</b> it.'])}
${tip('Get a quicker answer','Put the course and assignment in the subject, for example "LEAD 101 Reflection Paper question".')}`);

S('Communication','s-calendar','Use the calendar',
'See due dates from all your courses, add your own events and subscribe from another calendar app.',
'calendar due dates agenda week month events feed subscribe',
()=>`
${fig('s_calendar','The calendar in Agenda view.')}
${ul(['Switch between <b>Week</b>, <b>Month</b> and <b>Agenda</b>. Agenda is a simple list.','Under <b>CALENDARS</b>, untick a course to hide it.','Select any item to open it.'])}
${H('Add your own event')}
${fig('s_cal_new','Adding an event.')}
${steps(['Select <b>+</b> at the top right.','On the <b>Event</b> tab, add a <b>Title</b>, <b>Date</b> and times.','Leave <b>Calendar</b> set to your own calendar so only you see it.','Select <b>Submit</b>.'])}
${H('See ReachLMS dates in another calendar app')}
${fig('s_cal_feed','The Calendar feed link.')}
${steps(['Select <b>Calendar feed</b> at the bottom right.','Copy the link and add it to Google Calendar, Outlook or Apple Calendar as a calendar you subscribe to.'])}
${note('Read-only and not instant','A subscribed calendar is read-only. Changes in ReachLMS can take a while to appear, because your calendar app decides how often it refreshes.')}`);

S('Communication','s-todo','Keep track of what is due',
'To do and Coming up show what needs doing next.',
'to do coming up what is due tasks reminders',
()=>`
${fig('s_course_home','To do on a course home page.')}
${ul(['<b>To do</b> appears on the Dashboard and on each course home page. It lists work you still need to do.','<b>Coming up</b> on the Dashboard lists dated items for the next week.','Select the <b>x</b> beside an item to hide it from the list.'])}`);

/* People */
S('People & groups','s-people','See who is in your course',
'Find your classmates and instructors.',
'people classmates instructors roster',
()=>`
${fig('s_people','The People page.')}
${steps(['Select <b>People</b> in the course menu.','Use <b>Search people</b> or filter by role.','Select a name to see their profile. To contact them, use Inbox.'])}`);

S('People & groups','s-groups','Join a group',
'Groups have their own space for working together.',
'groups join group self sign up team',
()=>`
${fig('s_groups','Groups in a course.')}
${steps(['Select <b>People</b>, then the <b>Groups</b> tab.','If your instructor has turned on self sign-up, a <b>Join</b> button appears next to groups that have space. A lock icon means you cannot join that group yourself.','Select a group name to open its own space with its own pages, discussions, files and announcements.'])}
${note('Groups set by your instructor','If your instructor places you in a group, you will see it here and cannot change it yourself.')}`);

/* Help */
S('Help','s-troubleshooting','Troubleshooting and getting help',
'Likely causes for common problems, and what to send when you ask for help.',
'help support problem error troubleshooting whatsapp email upload quiz',
()=>`
${fig('t_help_tray','Support options under Help.')}
${H('An upload fails')}
${ul(['Check the assignment accepts your file type.','Check the file is not too large.','Check the assignment is still open (its <b>Available</b> dates).','Check your internet connection, then try again.'])}
${H('A quiz will not load or your connection drops')}
${ul(['Check the time limit and the time the quiz closes.','Contact your instructor straight away with the quiz name and what happened. Do not keep refreshing a timed quiz.'])}
${H('Other common problems')}
${ul(['<b>You cannot find an assignment:</b> look in <b>Modules</b>. Some items only open after you finish earlier ones.','<b>Due times look wrong:</b> check your time zone under <b>Account</b>, then <b>Settings</b>, if you have that link. If not, ask your institution to check it.','<b>You are not getting emails:</b> check <b>Account</b>, then <b>Notifications</b>, and your spam folder.','<b>A page will not load:</b> try another browser or a private window.'])}
${H('Who to ask')}
${ul(['Course content, deadlines and grades: your instructor, through Inbox.','Enrolment, missing courses and passwords: your institution.','Something in ReachLMS not working: select <b>Help</b> in Global Navigation for your institution\'s support options.'])}
${note('What to include','Tell support the course, the item, what you were doing, the error you saw, and the date, time and time zone. Never send your password.')}`);

})();
