/* ReachLMS Guides: faculty content */
(function(){
const {art,P,H,steps,fig,tip,note,warn,ul,ok,pre,applies,L} = window.RL;
const F = (cat, id, t, s, kw, body) => art('faculty', cat, id, t, s, kw, body);

/* Course setup */
F('Course setup','f-tour','Find your way around a course as an instructor',
'What you see as an instructor, and the tools on the course home page.',
'course home teacher view sidebar course status view as student',
()=>`
${fig('t_course_home','A course home page in instructor view.')}
${ul([
 'Links in the course menu with a crossed-out eye are hidden from the course menu for students. Hiding a link tidies the menu; it does not stop students reaching content another way, such as through Modules.',
 '<b>Course status</b> shows whether the course is published.',
 'The buttons on the right are <b>Import Existing Content</b>, <b>Choose home page</b>, <b>View Course Stream</b>, <b>Course setup checklist</b>, <b>New Announcement</b> and <b>View Course Notifications</b>.',
 '<b>To do</b> lists work waiting to be graded. <b>Coming up</b> lists upcoming dates.',
 '<b>View as Student</b> shows you the course through the Test Student. See '+L('f-student-view')+'.'])}`);

F('Course setup','f-settings','Set the course name, dates and time zone',
'Course details controls the basics: name, code, image, time zone, dates and grading scheme.',
'course settings course details name code time zone dates participation default due time image',
()=>`
${fig('t_settings','Settings, Course details tab.')}
${steps([
 'Select <b>Settings</b> in the course menu. The <b>Course details</b> tab opens.',
 'Select <b>Choose image</b> to add a picture for the course card.',
 'Check the <b>Name</b> and <b>Course code</b>. The course code is the short name shown on course cards and at the top of pages.',
 'Set the <b>Time zone</b> to where most of your students are.'])}
${fig('t_settings_lower','Further down the Course details tab.')}
${steps([
 'Under <b>Participation</b>, choose whether the course follows its term dates or its own <b>Start</b> and <b>End</b> dates. You can also stop students seeing the course before it starts or after it ends.',
 'Set a <b>Default due time</b> so new due dates use the same time.',
 'Tick <b>Enable course grading scheme</b> if you want letter grades.',
 'Select <b>Update course details</b>.'])}`);

F('Course setup','f-settings-tools','Use the course tools on the Settings page',
'Copy, import, export and check a course from the Settings sidebar, and what to know before you end, reset or delete one.',
'course statistics course calendar end this course delete copy import export reset validate links',
()=>`
${fig('t_settings_sidebar','The tools on the right of the Settings page.')}
${H('Everyday tools')}
${ul([
 '<b>Course Statistics</b>: activity totals for the course.',
 '<b>Course Calendar</b>: the calendar filtered to this course.',
 '<b>Copy this course</b>, <b>Import Course Content</b> and <b>Export Course Content</b>. See '+L('f-copy-export')+' and '+L('f-import')+'.',
 '<b>Validate Links in Content</b>: finds broken links and images.',
 '<b>Current users</b>: how many students, teachers, TAs, designers and observers are enrolled.'])}
${H('Actions that affect students')}
${P('Read what each action does before you use it. These options may not appear if your role does not allow them; if you need one, contact your administrator.')}
${ul([
 '<b>End this Course</b> ends the course for everyone. Students can usually still view it, but cannot take part. Ask your administrator before ending a course early.',
 '<b>Delete this Course</b> removes the course for everyone enrolled. Only an administrator can restore it. Do not delete a course that has student work or grades.',
 '<b>Reset Course Content</b> replaces the course with an empty copy. It cannot be undone.'])}
${warn('An export is not a full backup','Export course content for reuse. The export does not keep student interactions or grades. Before you reset a live course, ask your administrator about backing up student records and submissions.')}`);

F('Course setup','f-navigation','Tidy the course menu',
'Hide links students do not need and put the important ones first.',
'navigation course menu hide links reorder',
()=>`
${fig('t_settings_nav','Settings, Navigation tab.')}
${steps(['Select <b>Settings</b>, then the <b>Navigation</b> tab.','Drag links up or down to reorder them.','Drag links you do not use down into the hidden section at the bottom of the page.','Select <b>Save</b> at the bottom.'])}
${tip('Keep one clear path','If everything is reached through Modules, consider hiding Pages and Files so students have one way through the course.')}`);

F('Course setup','f-sections','Add sections',
'Sections split a course into groups of students, for example different cohorts.',
'sections cohort add section dates',
()=>`
${fig('t_settings_sections','Settings, Sections tab.')}
${steps(['Select <b>Settings</b>, then the <b>Sections</b> tab.','Type a name under <b>Add a new section</b> and select <b>+ Section</b>.','Select a section\'s name to change its dates or see who is in it.'])}
${P('You can then give a section different due dates, post announcements to one section, and filter the gradebook by section.')}`);

F('Course setup','f-home','Choose the course home page',
'Decide what students see first when they open your course.',
'home page front page choose home page modules syllabus',
()=>`
${fig('t_choose_home','Choose course home page.')}
${steps(['On the course Home page, select <b>Choose home page</b> on the right.','Choose <b>Course activity stream</b>, <b>Pages front page</b>, <b>Course modules</b>, <b>Assignments list</b> or <b>Syllabus</b>.','If you choose Pages front page, select <b>Change</b> to pick which page.','Select <b>Save</b>.'])}
${tip('A home page that works','A short welcome, one clear "start here" instruction and a link or button for each module.')}`);

F('Course setup','f-student-view','Check your course with View as Student',
'Check the course layout and most activities as the Test Student.',
'view as student test student reset student leave student view',
()=>`
${fig('t_student_view_bar','Student View.')}
${steps(['Select <b>View as Student</b> at the top right of a course page.','A bar at the bottom shows you are in Student View. Open pages, submit assignments and take quizzes as the Test Student.','Select <b>Reset student</b> to clear the Test Student\'s resettable activity.','Select <b>Leave student view</b> to go back.'])}
${note('What Student View cannot check','The Test Student cannot fully test groups, peer reviews, Inbox or external apps, and it does not show what one particular student can access. For those, ask your administrator for an authorised test account. <b>Reset student</b> does not remove everything: some activity that involves other people, such as discussion replies, can remain.')}
${tip('Practise grading','Work the Test Student submits appears in the gradebook and SpeedGrader, so you can try out grading before real submissions arrive.')}`);

F('Course setup','f-publish','Publish a course',
'Students cannot open a course until it is published.',
'publish unpublish course status',
()=>`
${fig('t_course_status','Course status on the Home page.')}
${steps(['On the course Home page, select the <b>Course status</b> button on the right.','Choose <b>Publish</b>.','Check that each module and item students need is also published (green tick).'])}
${warn('Published course, unpublished content','Publishing the course does not publish its modules, pages or assignments. Students cannot see unpublished items.')}
${note('Published is not the only check','A published item can still be unavailable to a student because of its dates, who it is assigned to, module requirements or the course\'s own dates. If a student cannot open something, check each of these.')}`);

F('Course setup','f-import','Import content into a course',
'Bring in content from another course or from a file instead of starting again.',
'import content migration copy course moodle common cartridge qti zip',
()=>`
${fig('t_import','Import content.')}
${steps(['Select <b>Settings</b>, then <b>Import Course Content</b> (or <b>Import Existing Content</b> on the Home page).','Choose a <b>Content type</b>. The options are: <b>Copy a Canvas course</b> (another course in ReachLMS), <b>Canvas course export package</b>, <b>Unzip .zip file into folder</b>, <b>Common Cartridge 1.x Package</b>, <b>Moodle 1.9/2.x</b> and <b>QTI .zip file</b>.','Choose the course or file, and whether to import all content or only some of it.','If dates need moving to the new term, use the option to adjust events and due dates.','Start the import. Progress appears under <b>Current jobs</b>.'])}
${P('Then check the imported dates. See '+L('f-dates')+'.')}
${note('Need help moving courses?','Contact ReachLMS to confirm the migration and course-refresh services included in your plan or implementation agreement.')}`);

F('Course setup','f-copy-export','Copy or export a course',
'Reuse a course for a new term, or export its content to use elsewhere.',
'copy course export content new term duplicate',
()=>`
${fig('t_copy','Copy a course.')}
${H('Copy into a new course')}
${steps(['Select <b>Settings</b>, then <b>Copy this course</b>.','Enter the new <b>Name</b>, <b>Course code</b>, <b>Start date</b>, <b>End date</b> and <b>Term</b>.','Choose all content or <b>Select specific content</b>.','Tick <b>Adjust events and due dates</b> to move dates to the new term.','Select <b>Create course</b>.'])}
${P('Then check the dates in the new course. See '+L('f-dates')+'.')}
${H('Export course content')}
${fig('t_export','Content exports.')}
${steps(['Select <b>Settings</b>, then <b>Export Course Content</b>.','Choose <b>Course</b> to export the course content, or <b>Quiz</b> for quizzes only.','Select <b>Create export</b>. When it is ready, download it from the same page.'])}
${warn('What an export keeps','The export is course content for reuse. It does not keep student interactions, submissions or grades. To keep a record of student work, ask your administrator.')}`);

F('People & groups','f-add-people','Add people to a course',
'Add students, teachers, TAs, designers and observers by email address, login ID or SIS ID.',
'add people enrol enroll student teacher ta designer observer role section',
()=>`
${fig('t_add_people','The Add people window.')}
${steps(['Select <b>People</b>, then <b>+ People</b>.','Under <b>Add user(s) by</b>, choose <b>Email address</b>, <b>Login ID</b> or <b>SIS ID</b>.','Type or paste the details. Separate several people with a comma or a new line.','Choose a <b>Role</b> and a <b>Section</b>. Tick <b>Can interact with users in their section only</b> if needed.','Select <b>Next</b>, check the names, then confirm to add them.'])}
${H('Roles')}
${ul(['<b>Student</b>: takes the course.','<b>Teacher</b>: manages and grades the course.','<b>TA</b>: helps teach. Your admin decides exactly what TAs can do.','<b>Designer</b>: builds content.','<b>Observer</b>: can follow a linked student, for example a parent or mentor.'])}`);

F('People & groups','f-manage-people','Manage people in your course',
'Change roles and sections, resend invitations and see each person\'s recorded activity.',
'people roster resend invitation edit role edit sections remove from course deactivate user details last activity',
()=>`
${fig('t_people','The People page.')}
${P('<b>Last Activity</b> and <b>Total Activity</b> show recorded course interactions. They do not capture all study time, offline reading or every action in the mobile app. Use them alongside submissions, grades and a conversation with the student.')}
${fig('t_people_menu','Options for one person.')}
${P('Select the three dots at the end of a row to:')}
${ul(['<b>Resend invitation</b>','<b>Edit sections</b> or <b>Edit role</b>','<b>User details</b>','<b>Deactivate user</b>','<b>Remove from course</b>'])}
${fig('t_user_course','A student\'s page in the course, with links to their reports.')}`);

F('People & groups','f-groups','Create groups',
'Groups get their own space and can be used for group assignments and discussions.',
'groups group set self sign-up create groups team',
()=>`
${fig('t_groups','The Groups tab under People.')}
${steps(['Select <b>People</b>, then <b>+ Group set</b>.'])}
${fig('t_new_group_set','Create Group Set.')}
${steps(['Enter a <b>Group Set Name</b>, for example "Project Teams".','Tick <b>Allow self sign-up</b> if students should choose their own group. You can also require group members to be in the same section.','Choose a group structure, then select <b>Save</b>.','Select <b>+ Group</b> to add groups, then drag students from <b>Unassigned Students</b> into groups.'])}`);

/* Content */
F('Course content','f-modules','Build modules',
'Modules set out your course week by week, in the order students should work through it.',
'modules add module add item text header publish reorder',
()=>`
${fig('t_modules','Modules in instructor view.')}
${H('Add a module')}
${fig('t_module_new','The Add Module window.')}
${steps(['Select <b>+ Module</b>.','Enter a <b>Module name</b>, for example "Module 1: Called to Lead".','Optionally tick <b>Lock Until</b> or add a prerequisite.','Select <b>Add Module</b>.'])}
${H('Add items to a module')}
${fig('t_module_add_item','Adding an item.')}
${steps(['Select <b>+</b> on the module.','Choose the type of item: assignment, quiz, file, page, discussion, text header, external URL or external tool.','Pick an existing item, or choose the <b>[ Create ... ]</b> option at the top of the list to make a new one.','Choose an <b>Indentation</b> if you want it indented, and select <b>Add item</b>.'])}
${tip('Use text headers','Headers such as Learn, Engage and Apply break a module into clear parts.')}
${H('Publish and reorder')}
${ul(['Select the icon at the end of a module or item to publish or unpublish it. A green tick means it is published. Students can open it once its dates, assigned audience and module requirements allow.','Select <b>Publish All</b> to publish everything at once.','Drag the dotted handle to move modules and items.'])}`);

F('Course content','f-module-options','Edit, move, duplicate and copy modules',
'Everything in the module and item menus.',
'module menu item menu move duplicate indent remove send to copy to',
()=>`
${fig('t_module_menu','The module menu.')}
${P('Select the three dots on a module to <b>Edit</b>, <b>Move contents...</b>, <b>Move module...</b>, <b>Assign To...</b>, <b>Delete</b>, <b>Duplicate</b>, <b>Send To...</b> another teacher or <b>Copy To...</b> another course.')}
${fig('t_item_menu','The item menu.')}
${P('Select the three dots on an item to <b>Edit</b>, <b>Move to...</b>, <b>Increase indent</b>, <b>Duplicate</b>, <b>Remove</b>, <b>Send To...</b> or <b>Copy To...</b>. Removing an item takes it out of the module but does not delete it.')}`);

F('Course content','f-module-requirements','Set requirements and prerequisites',
'Make students complete modules in order and track their progress.',
'requirements prerequisites lock until sequential order complete all complete one view progress',
()=>`
${fig('t_module_settings','Edit Module Settings.')}
${steps(['Select the three dots on a module, then <b>Edit</b>.','Tick <b>Lock Until</b> to open the module on a set date.','Select <b>+ Prerequisite</b> to require another module first.','Select <b>+ Requirement</b>. Choose <b>Complete all</b> or <b>Complete one</b>, then choose an item and what students must do, for example <b>View the item</b>.','Tick <b>Students must move through requirements in sequential order</b> to open items one at a time.','Select <b>Save</b>.'])}
${H('See student progress')}
${fig('t_view_progress','Module progression.')}
${P('Select <b>View progress</b> on the Modules page to see how far each student has got. The test student is not listed.')}`);

F('Course content','f-pages','Create and manage pages',
'Pages hold readings, instructions, videos and links.',
'pages create page front page page history send to copy to',
()=>`
${fig('t_pages','Pages in a course.')}
${steps(['Select <b>Pages</b>, then <b>+ Page</b>.','Give the page a title and add your content. For help with the editor, see '+L('f-editor')+'. To add a YouTube or Vimeo video, see '+L('f-embed-video')+'.','Select <b>Save</b>. Publish the page from the page itself, or from Modules.'])}
${fig('t_page_options_menu','Page options.')}
${P('On a page, select the three dots to <b>Delete</b>, <b>View page history</b>, <b>Use as Front page</b>, <b>Send To...</b> or <b>Copy To...</b>. Page history lets you see and restore earlier versions.')}`);

F('Course content','f-editor','Use the content editor',
'The editor appears on pages, assignments, discussions, announcements and quizzes.',
'editor rich content links images media documents accessibility checker html fullscreen word count',
()=>`
${fig('t_page_edit','The editor on a page.')}
${ul(['Use the menus (<b>Edit</b>, <b>View</b>, <b>Insert</b>, <b>Format</b>, <b>Tools</b>, <b>Table</b>) and the toolbar for headings, bold, colours, lists and more.','Choose <b>Paragraph</b> and then a heading level for headings, instead of making text bold. Screen readers use headings to move around a page.','The bottom bar shows the word count, the <b>Accessibility checker</b>, the HTML editor and full screen. To embed a YouTube or Vimeo video with the HTML editor, see '+L('f-embed-video')+'.'])}
${H('Add links, images and media')}
${fig('t_rce_links','The Links menu.')}
${P('<b>Links</b> offers <b>Course Link</b> (any item in your course) and <b>External Link</b>.')}
${fig('t_rce_images','The Images menu.')}
${P('<b>Images</b> offers <b>Upload image</b>, <b>Course Images</b> and <b>User Images</b>. Add a short description of each image for students who use screen readers.')}
${fig('t_rce_media','The media menu.')}
${P('<b>Record/upload media</b> offers <b>Course Media</b> and <b>User Media</b>. The <b>Documents</b> button adds a file from the course.')}
${H('Check accessibility')}
${fig('t_rce_a11y','The Accessibility checker.')}
${P('Select <b>Accessibility checker</b> at the bottom of the editor. It lists problems such as missing image descriptions or poor contrast, and offers fixes.')}
${H('Page options')}
${fig('t_page_edit_options','Options under the editor on a page.')}
${P('Under the editor you can choose who can edit the page, tick <b>Add to student to-do</b>, set <b>Assign Access</b> dates and tick <b>Notify users that this content has changed</b>. Then select <b>Save</b>.')}`);

F('Course content','f-embed-video','Embed a YouTube or Vimeo video in a page',
'Copy a video\'s embed code from YouTube or Vimeo and paste it into a page with the HTML editor, so students can watch it without leaving ReachLMS.',
'embed video youtube vimeo iframe embed code html editor page share copy paste',
()=>`
${pre('You need the video open on YouTube or Vimeo. The video\'s owner must allow embedding, and the video must not be private. On YouTube, <b>Public</b> or <b>Unlisted</b> videos work.')}
${H('Get the embed code from YouTube')}
${fig('t_embed_yt_page','A YouTube video page.')}
${steps(['Open the video on YouTube.','Select <b>Share</b> below the video.'])}
${fig('t_embed_yt_share','The YouTube Share window.')}
${steps(['Select <b>Embed</b>. It is the first option in the row.'])}
${fig('t_embed_yt_code','The YouTube Embed Video window.')}
${steps(['Select <b>Copy</b> at the bottom right. The whole code, from &lt;iframe to &lt;/iframe&gt;, is copied for you.'])}
${tip('Start the video at a set time','Tick <b>Start at</b> and enter a time before you select <b>Copy</b>. Under <b>EMBED OPTIONS</b> you can also hide the player controls.')}
${H('Get the embed code from Vimeo')}
${fig('t_embed_vm_page','A Vimeo video page.')}
${steps(['Open the video on Vimeo.','Point at the video. A column of buttons appears on the right of the player.','Select the <b>Embed</b> button, the one marked &lt;/&gt;.'])}
${fig('t_embed_vm_code','The Vimeo Embed panel.')}
${steps(['Select <b>Copy</b> next to the embed code.'])}
${note('No embed button?','The video\'s owner has turned embedding off, or limited it to certain websites. Ask the owner to allow embedding on your ReachLMS web address, or add a link to the video instead.')}
${H('Paste the code into a page')}
${fig('t_embed_editor','A new page in the editor.')}
${steps(['In your course, select <b>Pages</b>, then <b>+ Page</b>. To add a video to an existing page, open it and select <b>Edit</b>.','Type the <b>Page title</b> and any text you want above the video.','Select the &lt;/&gt; button at the bottom right of the editor to switch to the HTML editor.'])}
${fig('t_embed_code','The HTML editor with a YouTube embed code pasted in.')}
${steps(['Click where you want the video to appear, start a new line and paste the code (Ctrl+V, or Cmd+V on a Mac). Paste the whole code and do not change it.','Select &lt;/&gt; again to go back to the rich text editor, if you want to add more text.'])}
${fig('t_embed_save','The buttons at the bottom of the page editor.')}
${steps(['Select <b>Save &amp; publish</b> to show the page to students now, or <b>Save</b> to keep it unpublished.'])}
${H('Check the video plays')}
${fig('t_embed_result','The finished page with a YouTube and a Vimeo video.')}
${steps(['Open the page and press play on each video.','Select <b>View as Student</b> at the top right and check the videos again. See '+L('f-student-view')+'.'])}
${ok('The videos play inside the page, so students do not need to leave ReachLMS.')}
${tip('Add more than one video','Paste each embed code on its own line, with a short heading above it so students know what they are watching.')}`);

F('Course content','f-files','Upload and manage files',
'Upload files, organise them in folders and control who can see them.',
'files upload folder publish unpublish restrict access schedule availability',
()=>`
${fig('t_files','Course Files.')}
${steps(['Select <b>Files</b>, then <b>Upload</b>, or drag files onto the page.','Select <b>+ Folder</b> to create a folder.','Use <b>Search for files</b> to find a file.'])}
${fig('t_files_access','Editing a file\'s availability.')}
${steps(['Select the publish icon next to a file.','Under <b>Availability</b>, choose <b>Publish</b>, <b>Unpublish</b>, <b>Only available with link</b> or <b>Schedule availability</b>.','Select <b>Update</b>.'])}
${P('The bar at the bottom of Files shows how much of the course storage is used.')}`);

F('Course content','f-syllabus','Write the syllabus',
'Add your course outline to the Syllabus page, and choose whether to show the Course Summary.',
'syllabus edit course summary outline',
()=>`
${fig('t_syllabus','The Syllabus page.')}
${steps(['Select <b>Syllabus</b>, then <b>Edit</b>.'])}
${fig('t_syllabus_edit','Editing the syllabus.')}
${steps(['Write your course description, expectations and grading policy.','Tick or untick <b>Show Course Summary</b>.','Select <b>Update syllabus</b>.'])}
${P('If you show it, the Course Summary lists assignments and calendar events with their dates, plus eligible to-do items. Undated items are listed separately. It updates when you add or change dates, but it is not a full list of every activity, so point students to Modules as well.')}`);

F('Course content','f-outcomes','Add learning outcomes',
'Outcomes link your assessments to learning goals and track how students are doing against them.',
'outcomes learning outcomes mastery import find group',
()=>`
${fig('t_outcomes','Learning outcomes.')}
${steps(['Select <b>Outcomes</b>.','Select <b>+ Outcome</b> to write a new one, <b>Find</b> to use outcomes from your account, or <b>Import</b> to load them from a file.','Use <b>+ Group</b> to organise outcomes into groups.','To measure an outcome, add it to a rubric. See '+L('f-rubrics')+'.'])}`);

F('Assignments & assessment','f-assignment','Create an assignment',
'Set the name, instructions, points, group and how students submit.',
'create assignment new assignment points display grade as submission type online text entry website url file uploads student annotation',
()=>`
${fig('t_assignment_new','A new assignment.')}
${steps(['Select <b>Assignments</b>, then <b>+ Assignment</b>.','Enter the <b>Assignment name</b> and write the instructions.','Set <b>Points</b>, the <b>Assignment group</b> and <b>Display grade as</b>.'])}
${fig('t_assignment_subtypes','Submission type options.')}
${steps(['Choose the <b>Submission type</b>. For Online, tick the options you accept: <b>Text entry</b>, <b>Website URL</b>, <b>Student Annotation</b> or <b>File Uploads</b>. You can tick <b>Restrict upload file types</b> to accept only certain files.','Under <b>Allowed attempts</b>, choose <b>Unlimited</b> or <b>Limited</b>.','Set who it is for and the dates. See '+L('f-dates')+'.','Select <b>Save &amp; publish</b>, or <b>Save</b> to keep it unpublished.'])}
${fig('t_assignment_view','A saved assignment.')}
${P('Next, add a rubric if you use one. See '+L('f-rubrics')+'.')}`);

F('Assignments & assessment','f-dates','Set due dates and give extensions',
'Set when work is due and when it is open, and give different dates to particular students or sections without removing the rest of the class.',
'due date available from until assign to extension time zone everyone',
()=>`
${fig('t_assignment_dates','Assign Access on an assignment.')}
${H('Set the dates for the class')}
${steps(['Open the assignment and select <b>Edit</b>. Scroll to <b>Assign Access</b>.','In <b>Assign to</b>, keep <b>Everyone</b> unless the work is only for certain sections, groups or students.','Set the <b>Due date</b> and <b>Time</b>. Under the date, ReachLMS shows the time in your time zone (Local) and in the course time zone (Course).','Set <b>Available from</b> and <b>Until</b> if students should only open and submit within a window. Leave them empty to keep it open.','Select <b>Save</b>.'])}
${H('Give someone an extension')}
${steps(['Keep the existing entry for the class. Do not remove Everyone or change its dates.','Select <b>+ Assign to</b> to add a separate entry.','In the new entry, choose the student, group or section.','Set their new <b>Due date</b> and, if needed, a later <b>Until</b> date so they can still submit.','Before saving, check the first entry now reads <b>Everyone else</b> (or still includes everyone who should have the work).','Select <b>Save</b>.'])}
${fig('t_assign_to_tray','The Assign to panel, opened from the assignment page.')}
${P('You can also select <b>Assign to</b> on the assignment page to change dates without opening the editor.')}
${warn('Removing the class entry removes the work','If you delete the Everyone entry, the assignment is no longer assigned to the rest of the class.')}
${warn('Check the time zone','23:59 in the course time zone may be the next morning for you or your students. Check the Local and Course lines.')}`);

F('Assignments & assessment','f-weights','Weight the final grade by assignment group',
'Put assignments into groups and decide how much each group counts.',
'assignment groups weighting weight percentage drop lowest never drop',
()=>`
${fig('t_assignments','Assignments grouped and weighted.')}
${steps(['On <b>Assignments</b>, select <b>+ Group</b> for each group you need, for example Discussions, Assignments and Quizzes.','Drag assignments into the right groups.'])}
${fig('t_ag_options','The Assignments options menu.')}
${steps(['Select the three dots at the top right, then <b>Assignment groups weight</b>.'])}
${fig('t_ag_weights','Assignment groups weight.')}
${steps(['Tick <b>Weight final grade based on assignment groups</b>.','Enter a percentage for each group. The total should be 100%.','Select <b>Save</b>.'])}
${H('Drop the lowest scores')}
${fig('t_ag_edit','Editing an assignment group.')}
${P('Select the three dots on a group, then <b>Edit</b>. Under <b>Number of scores to ignore for each student</b>, set <b>Lowest scores</b> or <b>Highest scores</b>, and add any assignment that should <b>Never drop</b>.')}
${tip('Edit all due dates at once','The same menu has <b>Edit Assignment Dates</b>, which lets you change every due date on one screen.')}`);

F('Assignments & assessment','f-grading-scheme','Use letter grades',
'Turn on a grading scheme to show letter grades as well as percentages.',
'grading scheme letter grades a b c',
()=>`
${fig('t_settings_lower','The grading scheme setting under Course details.')}
${steps(['Select <b>Settings</b>.','Tick <b>Enable course grading scheme</b>.','Select <b>view grading scheme</b> to see or change the scale.','Select <b>Update course details</b>.'])}
${P('Students\' totals may then include a letter grade based on the selected scheme.')}`);

F('Assignments & assessment','f-rubrics','Create, attach and reuse rubrics',
'Rubrics make grading quicker and fairer, and show students what you are looking for.',
'rubric criteria ratings create edit find another rubric use for grading',
()=>`
${fig('t_rubric_view','A rubric on an assignment.')}
${H('Add or edit a rubric')}
${fig('t_rubric_edit','Editing a rubric.')}
${steps(['On the assignment page, select <b>+ Rubric</b> (or the pencil to edit an existing one).','Give the rubric a title.','For each criterion, write a description and set the rating levels and points. Select <b>+ Criterion</b> to add another row, or <b>Find outcome</b> to add a learning outcome.','Tick <b>Use this rubric for assignment grading</b> if the rubric score should fill the assignment grade.','Select <b>Update rubric</b> (or create it, if it is new).'])}
${H('Reuse a rubric')}
${fig('t_rubric_find','Find a rubric.')}
${P('Select <b>Find another rubric</b> (the magnifying glass), pick a rubric from this course or your account, and select <b>Use this rubric</b>.')}
${fig('t_rubrics_page','The Rubrics page.')}
${P('All your course rubrics are listed under <b>Rubrics</b> in the course menu, where you can also select <b>+ Add rubric</b>.')}`);

F('Assignments & assessment','f-peer-group','Set up peer reviews and group assignments',
'Let students review each other\'s work, or hand in one submission per group.',
'peer review group assignment reviews per user anonymous',
()=>`
${fig('t_peer_group','Group and peer review options on an assignment.')}
${H('Group assignment')}
${steps(['Create a group set first (People, then + Group set).','In the assignment, tick <b>This is a group assignment</b> and choose the group set.','Choose whether everyone in the group gets the same grade or each student is graded on their own.'])}
${H('Peer reviews')}
${steps(['Tick <b>Require peer reviews</b>.','Choose to assign reviews yourself or let ReachLMS assign them automatically, and how many reviews each student does.','Tick the anonymous option if reviewers should not see names.','Save the assignment.'])}
${note('After students submit','Students see their peer reviews once they have submitted their own work.')}`);

F('Assignments & assessment','f-discussions','Create discussions',
'Set a topic, choose how students take part, and grade it if you want.',
'discussion create graded threaded group discussion pin podcast liking',
()=>`
${fig('t_discussions','Discussions in a course.')}
${steps(['Select <b>Discussions</b>, then <b>+ Add Discussion</b>.'])}
${fig('t_disc_new','A new discussion.')}
${steps(['Enter the <b>Topic title</b> and write the prompt.','Set the options (below).','Set <b>Assign Access</b> dates if needed.','Select <b>Save and Publish</b>, or <b>Save</b> to keep it unpublished.'])}
${fig('t_disc_new_options','Discussion options.')}
${ul(['<b>Disallow threaded replies</b>: replies only to the main topic.','<b>Participants must respond to the topic before viewing other replies</b>.','<b>Graded</b>: adds points, an assignment group and a due date.','<b>This is a Group Discussion</b>: each group has its own copy.','<b>Allow \'liking\'</b>, <b>Enable podcast feed</b> and <b>Add to student to-do</b>.','Anonymous options, and the default thread and sort order.'])}
${H('Manage discussions')}
${fig('t_disc_menu','Discussion options.')}
${P('Select the three dots next to a discussion to <b>Edit</b>, <b>Assign To...</b>, <b>Pin</b>, <b>Duplicate</b>, <b>Send To...</b>, <b>Copy To...</b> or <b>Delete</b> it.')}
${fig('t_disc_view','A discussion with a student post.')}`);

F('Assignments & assessment','f-quiz','Create a quiz',
'Set up a quiz, choose its options and publish it.',
'quiz create shuffle time limit attempts quiz score to keep access code ip filter classic quizzes',
()=>`
${applies('Classic Quizzes in ReachLMS')}
${fig('t_quizzes','Quizzes in a course.')}
${steps(['Select <b>Quizzes</b>, then <b>+ Quiz</b>.','On the <b>Details</b> tab, add a title and instructions, choose the <b>Quiz type</b> and <b>Assignment group</b>.'])}
${fig('t_quiz_edit','Quiz options.')}
${ul(['<b>Shuffle answers</b>.','<b>Time limit</b> in minutes.','<b>Allow multiple attempts</b>, with <b>Quiz score to keep</b> and <b>Allowed attempts</b>.','<b>Let students see their quiz responses</b> and when, and <b>Let students see the correct answers</b>, with optional show and hide dates.'])}
${fig('t_quiz_edit_lower','More quiz options.')}
${ul(['<b>Show one question at a time</b>.','<b>Require an access code</b> and <b>Filter IP addresses</b> for supervised quizzes.','<b>Assign</b> sets who it is for and the due and availability dates.'])}
${steps(['Add questions on the <b>Questions</b> tab. See '+L('f-quiz-questions')+'.','Select <b>Save</b>, then publish the quiz.'])}
${fig('t_quiz_view','A saved quiz.')}
${P('From the quiz page, select <b>Preview</b> to try it yourself. The links on the right open <b>Quiz Statistics</b>, <b>Moderate this quiz</b> and <b>SpeedGrader</b>.')}`);

F('Assignments & assessment','f-quiz-questions','Add quiz questions',
'Write questions, pick random questions from a group, or reuse questions from a bank.',
'quiz questions new question question group find questions question bank multiple choice answers classic quizzes',
()=>`
${applies('Classic Quizzes in ReachLMS')}
${fig('t_quiz_questions','The Questions tab.')}
${steps(['Open the quiz, select <b>Edit</b>, then the <b>Questions</b> tab.','Select <b>+ New question</b>.'])}
${fig('t_quiz_new_question','A new question.')}
${steps(['Choose the question type (multiple choice is selected first) and the points.','Write the question.','Fill in the answers and mark the correct one.','Select <b>Update question</b>.'])}
${H('Random questions and question banks')}
${ul(['<b>+ New question group</b> picks a set number of questions at random, so students get different questions.','<b>Find questions</b> adds questions from a question bank.'])}
${fig('t_quiz_settings_menu','Manage question banks.')}
${P('To set up banks, go to <b>Quizzes</b>, select the three dots and choose <b>Manage question banks</b>.')}`);

F('Assignments & assessment','f-quiz-moderate','Give a student extra attempts',
'Give one student more attempts or more time, and make sure the quiz is still open for them.',
'moderate quiz extra attempts unlock extension extra time until',
()=>`
${applies('Classic Quizzes in ReachLMS')}
${fig('t_quiz_moderate','Moderate quiz.')}
${steps(['Open the quiz and select <b>Moderate this quiz</b> on the right.','Find the student and select the pencil at the end of their row.'])}
${fig('t_quiz_moderate_dialog','Student extensions.')}
${steps(['Enter the number of <b>Extra attempts</b>. If the quiz has a time limit, you can also add extra minutes here.','Tick <b>Manually unlock the quiz for the next attempt</b> if the quiz is locked for the student.','Select <b>Save</b>.','Check the student\'s <b>Available from</b> and <b>Until</b> dates on the quiz. If the full attempt will not fit before Until, give the student their own later Until date. See '+L('f-dates')+'.','Ask the student to confirm they can start the quiz.'])}
${warn('The closing time still applies','Extra attempts and extra time do not change the Until date. When the quiz closes, an attempt in progress ends, even if time is left.')}`);

F('Marking & grades','f-speedgrader','Grade in SpeedGrader',
'Open each submission, grade it with the rubric, leave feedback and move to the next student.',
'speedgrader grading marking feedback rubric comments next student',
()=>`
${pre('Check the assignment\'s posting policy before you start, so students do not see grades early. See '+L('f-posting')+'.')}
${fig('t_sg','SpeedGrader.')}
${steps(['Open the assignment and select <b>SpeedGrader</b> on the right. You can also open it from the gradebook or a quiz.','Choose a student from the list at the top right, or use the arrows to move between students.','Read the submission in the middle of the screen.','Type a score in the grade box, or select <b>View rubric</b> to grade with the rubric.'])}
${H('Grade with the rubric')}
${fig('t_sg_rubric','The rubric in SpeedGrader.')}
${steps(['Select a rating for each criterion. The points fill in for you.','Select <b>Save</b>.','If <b>Use this rubric for assignment grading</b> is ticked on the rubric, the score fills the grade box. If not, type the assignment grade yourself and check it.'])}
${H('Leave comments')}
${fig('t_sg_comments','Comments in SpeedGrader.')}
${steps(['Scroll down the right-hand panel to <b>Assignment comments</b>.','Type your comment. Use the paperclip to attach a file.','Select <b>Submit</b>.'])}
${H('File submissions')}
${fig('t_sg_file','A file submission in SpeedGrader.')}
${P('When a student uploads a file, it opens in the middle of the screen and is listed under <b>Submitted files</b>. Any comment the student added appears under the comments.')}
${H('Settings')}
${fig('t_sg_settings','The SpeedGrader settings menu.')}
${P('Select the gear icon at the top left for <b>Options</b> (such as sorting students and hiding names), <b>Keyboard shortcuts</b> and <b>Help</b>.')}`);

F('Marking & grades','f-annotation','Annotate student work',
'Mark up students\' files with comments linked to the exact place in their work.',
'annotation annotate integrated assignment annotation highlight comment pdf',
()=>`
${pre('Integrated Assignment Annotation must be included in your institution\'s plan and turned on. If you do not see the tools, contact your administrator.')}
${fig('w_annotation','What students see when Integrated Assignment Annotation is used: each annotation is linked to a comment.')}
${P('With Integrated Assignment Annotation, each annotation you make on a student\'s file is linked to a comment, and each comment links back to its place in the work. Students can select <b>View in document</b> under a comment to jump to that spot.')}
${steps(['Open a file submission in SpeedGrader.','Use the annotation tools on the document to highlight, comment or draw.','Each annotation appears as a comment beside the document.'])}`);

F('Marking & grades','f-gradebook','Use the gradebook',
'See every student\'s scores in one place, enter grades and set statuses.',
'gradebook grades enter grades status late missing excused grade detail tray',
()=>`
${fig('t_gb','The gradebook.')}
${H('Enter a grade')}
${steps(['Select a cell, type the score and press Enter.','To set a status or leave a comment, select the cell and open the grade details.'])}
${fig('t_gb_tray','Grade details.')}
${P('Here you can change the grade, set the status to <b>None</b>, <b>Late</b>, <b>Missing</b> or <b>Excused</b>, read and <b>Leave a comment</b>, and open SpeedGrader. Use the arrows to move between assignments and students.')}
${H('Views and filters')}
${fig('t_gb_view','The View menu.')}
${P('<b>View</b> lets you change how columns are arranged, add filters, change status colours and show or hide columns.')}
${fig('t_gb_menu','The Gradebook menu.')}
${P('The <b>Gradebook</b> menu switches between <b>Traditional Gradebook</b> and <b>Individual Gradebook</b>, and opens <b>Gradebook history</b>.')}`);

F('Marking & grades','f-gb-column','Message students, curve grades and set default grades',
'The options on each assignment column in the gradebook.',
'message students who curve grades set default grade download submissions hide grades enter grades as',
()=>`
${fig('t_gb_col_menu','Options for an assignment column.')}
${P('Select the three dots at the top of an assignment column to:')}
${ul(['<b>Sort by</b> score or status.','Open <b>SpeedGrader</b>.','<b>Message students who</b> have not submitted, have not been graded, or scored above or below a mark.','<b>Curve grades</b> or <b>Set default grade</b>.','Post or <b>Hide grades</b>.','Choose how grades are entered with <b>Enter Grades as</b>.','<b>Download submissions</b>.','Change the <b>Grade Posting Policy</b>.'])}`);

F('Marking & grades','f-late-policies','Set late and missing policies',
'Take points off late work automatically, and give eligible missing work a set grade.',
'late policy missing policy deduction gradebook settings',
()=>`
${fig('t_gb_settings','Gradebook Settings, Late Policies.')}
${steps(['In the gradebook, select the gear icon.','On <b>Late Policies</b>, tick <b>Automatically apply grade for missing submissions</b> and enter the grade as a percentage.','Tick <b>Automatically apply deduction to late submissions</b>. Set the <b>Late submission deduction %</b>, the <b>Deduction interval</b> and the <b>Lowest possible grade %</b>.','Select <b>Apply Settings</b>.','Look over the affected grades in the gradebook.'])}
${note('Which work the missing policy affects','The missing policy gives a percentage of the available points to eligible submissions marked Missing: usually online assignments whose due date has passed with nothing submitted. If a grade is not applied, check the submission type, the due date and the status.')}`);

F('Marking & grades','f-posting','Post grades when you are ready',
'Keep grades and comments hidden while you grade, then release them together.',
'post grades hide grades grade posting policy manually automatically',
()=>`
${fig('t_gb_settings_post','Gradebook Settings, Grade Posting Policy.')}
${H('Before you start grading')}
${steps(['In the gradebook, open the menu on the assignment\'s column and select <b>Grade Posting Policy</b>. To set it for the whole course, select the gear icon, then <b>Grade Posting Policy</b>.','Choose <b>Manually Post Grades</b> and select <b>Apply Settings</b> (or <b>Save</b>).','Check the assignment\'s own policy: an assignment policy overrides the course policy.'])}
${warn('Switching to manual does not hide grades already posted','If students can already see some grades, open the assignment column menu and select <b>Hide grades</b>.')}
${H('Release the grades')}
${steps(['When you have finished grading, open the assignment column menu.','Select <b>Post grades</b> and choose who to post to.'])}
${note('Peer reviews','Comments students leave for each other in peer reviews are not held back by the posting policy.')}`);

F('Marking & grades','f-export-grades','Export, import and review grade changes',
'Download grades as a spreadsheet, upload grades, and see every change made.',
'export grades import csv spreadsheet gradebook history',
()=>`
${fig('t_gb_actions','The Actions menu.')}
${ul(['<b>Export Entire Gradebook</b> or <b>Export Current Gradebook View</b> downloads a CSV file.','<b>Import</b> uploads a CSV of grades. Keep the student and ID columns from the export, and check the changes before you confirm.'])}
${fig('t_gb_history','Gradebook history.')}
${P('Gradebook history (from the <b>Gradebook</b> menu) shows every grade change with the date, student, grader, assignment and the grade before and after. Filter by <b>Student</b>, <b>Grader</b>, <b>Artefact</b> or date.')}`);

/* Communication */
F('Communication','f-announcements','Post announcements',
'Send news and reminders to the whole course or to one section.',
'announcements post delay schedule sections allow comments',
()=>`
${fig('t_announcements','Announcements in instructor view.')}
${steps(['Select <b>Announcements</b>, then <b>+ Add Announcement</b>.'])}
${fig('t_ann_new','A new announcement.')}
${steps(['Enter a <b>Topic title</b> and your message. Use <b>Attach</b> to add a file.','In <b>Post to</b>, keep <b>All sections</b> or choose a section.'])}
${fig('t_ann_new_options','Announcement options.')}
${steps(['Tick <b>Allow Participants to Comment</b> or <b>Allow \'liking\'</b> if you want.','To schedule it, set the <b>Available from</b> date and time.','Select <b>Publish</b>.'])}`);

F('Communication','f-inbox','Message students',
'Send a message to one student, a group, a section or the whole class.',
'inbox message students individual message section bulk',
()=>`
${fig('t_inbox_compose','Compose message.')}
${steps(['Select <b>Inbox</b>, then the compose button.','Choose the <b>Course</b>.','Tick <b>Send an individual message to each recipient</b> so each student gets their own copy and replies come back privately.','Add people in <b>To</b>. You can pick individuals, groups or whole sections from the address book.','Add a <b>Subject</b> and <b>Message</b>, then select <b>Send</b>.'])}
${tip('Message only those who need it','In the gradebook, use <b>Message students who</b> on an assignment column to reach only students who have not submitted.')}`);

F('Communication','f-calendar','Add events to the course calendar',
'Add live sessions and other events, and see your course dates at a glance.',
'calendar event course event frequency location',
()=>`
${fig('t_calendar','The calendar.')}
${steps(['Select <b>Calendar</b>, then <b>+</b>.'])}
${fig('t_cal_new','Adding an event.')}
${steps(['On the <b>Event</b> tab, enter the <b>Title</b>, <b>Date</b>, <b>From</b> and <b>To</b> times, and the <b>Location</b>.','Set <b>Frequency</b> if it repeats.','Set <b>Calendar</b> to your course so students see it.','Select <b>More options</b> to add a description, or <b>Submit</b> to save.'])}
${tip('Change a due date quickly','In Week or Month view you can drag an assignment to a new day.')}`);

/* Analytics */
F('Analytics & reports','f-analytics','The ReachLMS Analytics Hub',
'What the Analytics Hub shows about students, courses and assessments, and how to get its figures if you are not an administrator.',
'analytics hub suite dashboard at risk engagement grade averages submissions by status course effectiveness assessment results',
()=>`
${pre('The Analytics Hub is in the admin area of ReachLMS and is included in plans with the ReachLMS analytics extensions. If you are not an administrator, ask your administrator for the figures or a CSV export for your students.')}
${fig('a_analytics_students','The Analytics Hub, Student Dashboard tab.')}
${P('The Hub has three tabs:')}
${ul(['<b>Student Dashboard</b>: at-risk students (an average grade under 60%), students with no activity in the last 30 days, the average days since students last interacted, and each student\'s scores, missing and late work.','<b>Course Effectiveness</b>: each course\'s students, average grade, passing and at-risk counts, modules, assessment items and recent activity.','<b>Assessment Results</b>: each assignment\'s average score and missing or late submissions, and the assignments that need attention.'])}
${P('For the full walkthrough, see '+L('a-analytics')+'.')}
${note('Use a flag as a prompt','An at-risk flag tells you to follow up. It does not explain why a student is struggling. Check their submissions and grades, then talk to them.')}`);

F('Analytics & reports','f-access-report','Check a student\'s activity',
'See what a student has opened, how often and when.',
'access report student activity times viewed last viewed participated',
()=>`
${steps(['Select <b>People</b>, then the student\'s name.','On the right, select <b>Access report</b>.'])}
${fig('t_user_course','A student\'s page in the course.')}
${fig('t_usage','The access report.')}
${P('The report lists each item the student opened, with the times viewed, the times they took part (for example posting or submitting) and when they last viewed it. The student\'s page also links to <b>Student grades</b>, <b>Interactions report</b> and <b>Outcomes report</b>.')}
${note('A partial picture','The report shows recorded course interactions. It does not capture all study time, offline reading or downloaded files read later.')}`);

F('Analytics & reports','f-interactions','See your interactions with students',
'Check when you last interacted with each student and what is waiting to be graded.',
'interactions report teacher activity last interaction ungraded',
()=>`
${fig('t_interactions','The interactions report.')}
${P('Open a student\'s page from <b>People</b> and select <b>Interactions report</b>. It lists each student with the time of your last interaction, their current and final score, and any ungraded assignments.')}`);

F('Analytics & reports','f-course-stats','View course statistics',
'Totals for activity, assignments, students and file storage.',
'course statistics totals assignments students file storage',
()=>`
${fig('t_stats','Course statistics.')}
${steps(['Select <b>Settings</b>, then <b>Course Statistics</b>.','Use the tabs: <b>Totals</b>, <b>Assignments</b>, <b>Students</b> and <b>File storage</b>.'])}`);

F('Analytics & reports','f-quiz-stats','Analyse quiz results',
'See how the class did and how each question performed.',
'quiz statistics item analysis student analysis question breakdown',
()=>`
${applies('Classic Quizzes in ReachLMS')}
${fig('t_quiz_stats','Quiz statistics.')}
${steps(['Open the quiz and select <b>Quiz Statistics</b> on the right.','<b>Quiz Summary</b> shows the average, high and low scores and the average time.','<b>Question Breakdown</b> shows how students answered each question.','Select <b>Student analysis</b> or <b>Item analysis</b> to download a detailed report.'])}
${note('Test Student','Attempts by the Test Student are not counted in quiz statistics.')}`);

F('Analytics & reports','f-early-warning','Spot students who need help',
'A short weekly routine using tools already in your course.',
'at risk struggling students early warning follow up',
()=>`
${fig('t_people','Last Activity on the People page.')}
${steps(['Each week, check <b>Last Activity</b> on the People page and message anyone who has not been in the course for a while.','After each deadline, use <b>Message students who</b> in the gradebook to reach students who have not submitted.','Before a one-to-one conversation, look at the student\'s <b>Access report</b> and grades.','If your institution uses the Analytics Hub, ask your administrator for the at-risk list for your course. See '+L('f-analytics')+'.'])}
${note('Activity is not the whole story','Last Activity shows recorded course interactions only. A student who works through a downloaded course in the mobile app may look less active than they are until they reconnect. Use activity as a reason to check in, not as a conclusion.')}`);

F('Launch','f-checklist','Course launch checklist',
'Work through this before students arrive. Your ticks are saved in this browser only.',
'checklist launch ready before course starts',
()=>`${fig('t_course_status','The last step: publish the course.')}${window.RL.P('Progress is stored in this browser, not against a course. Select <b>Reset checklist</b> before you use it for another course.')}`+window.RL.checklist([
 'Course name, code, image and time zone set','Home page chosen and clear','Course menu tidied, unused links hidden','Syllabus written, including how grades work','Assignment groups set up, and weighted to 100% if you use weighting','Grading scheme turned on, if you use letter grades','Grade posting policy checked','Modules named, in order and published','Requirements and prerequisites set, if used','Every graded item has points, a group, an audience and a due date','Due times checked against the course time zone','Rubrics added to the main assignments, if used','Quizzes previewed and published','Groups set up for group work, if used','Welcome announcement written or scheduled','Course checked with View as Student','Course published']));

})();
