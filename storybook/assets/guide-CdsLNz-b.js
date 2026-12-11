import{t as p}from"./PageHeader-XOw7jz-a.js";const y={group:"Controls",parent:"Checklist",title:"Extend it",lead:"Every grid hook and cell slot works on the checklist.",iconName:"Puzzle",imports:"import { Checklist, IChecklistFieldMapping, IGrid } from '@talxis/base-controls'",knowledge:["checklist","grid","extension-model"],usedIn:["Launch checklist"],sections:[{title:"Lock finished items",text:"A lock hook stops users editing an item once it is ticked off.",example:"lock-finished",demo:{steps:[{say:"The bank accounts are reconciled, so the item is locked. Try to rename it.",do:"doubleClick",target:"cell:Reconcile the bank accounts/name",pause:1800},{say:"To fix it, untick it first.",do:"click",target:"cell:Reconcile the bank accounts/completed",pause:900},{say:"Now the name edits.",do:"doubleClick",target:"cell:Reconcile the bank accounts/name",pause:500},{say:"Now the name edits.",do:"type",text:"Reconcile the bank and card accounts",pause:300},{say:"Now the name edits.",do:"press",text:"Enter",pause:1e3},{say:"Tick it again and it is locked once more.",do:"click",target:"cell:Reconcile the bank and card accounts/completed",pause:2200}]},suggestions:["Lock items that belong to someone else"]},{title:"Change how items look",text:"A slot draws the check as a star, and finished names fade.",example:"custom-check",demo:{steps:[{say:"Finished The Remains of the Day? Star it and the title fades.",do:"click",target:"cell:The Remains of the Day/completed",pause:1800},{say:"Things Fall Apart is read too.",do:"click",target:"cell:Things Fall Apart/completed",pause:1800},{say:"Starred the wrong one? Click again and the title comes back.",do:"click",target:"cell:Things Fall Apart/completed",pause:2200}]},suggestions:["Draw a green tick in a circle instead of a star","Show finished names in italics"]},{title:"A command on an item",text:"A cell hook adds Assign to me to items with no owner.",example:"item-command",demo:{steps:[{say:"Two bugs have no owner. Point at the export bug.",do:"hover",target:"cell:Export drops the last row/owner",pause:700},{say:"Assign it to yourself in one click.",do:"click",target:"text:Assign to me",pause:1800},{say:"The dark mode bug as well.",do:"hover",target:"cell:Dark mode hides the logo/owner",pause:700},{say:"The dark mode bug as well.",do:"click",target:"text:Assign to me",pause:1800},{say:"Bugs with an owner offer no command.",do:"hover",target:"cell:Search ignores accents/owner",pause:2e3}]},suggestions:["Add Clear the owner to items that have one","Add a command that moves the due date a week later"]}]},g={group:"Controls",parent:"Checklist",title:"Totals, saving and wording",lead:"Add a total under the list, hold changes until Save, and use your own words.",iconName:"Save",imports:"import { Checklist, createAggregationModule, createEditingModule, LabelsProvider } from '@talxis/base-controls'",knowledge:["checklist","grid","localization"],usedIn:["Launch checklist"],sections:[{title:"A total under the list",text:"A sum under the list adds up every item's hours as they change.",example:"totals",demo:{highlights:[{target:"text:Sum",label:"The total"}],steps:[{say:"The fit-out is 37 hours. The coffee machine needs plumbing: make it 10.",do:"doubleClick",target:"cell:Install the coffee machine/estimate",pause:500},{say:"The fit-out is 37 hours. The coffee machine needs plumbing: make it 10.",do:"type",text:"10",pause:300},{say:"The fit-out is 37 hours. The coffee machine needs plumbing: make it 10.",do:"press",text:"Enter",pause:700},{say:"The total follows at once: 43 hours.",do:"show",target:"text:Sum",pause:2e3},{say:"The menu boards are quicker than planned.",do:"doubleClick",target:"cell:Hang the menu boards/estimate",pause:500},{say:"The menu boards are quicker than planned.",do:"type",text:"1",pause:300},{say:"The menu boards are quicker than planned.",do:"press",text:"Enter",pause:2200}]},suggestions:["Show the average estimate instead of the total","Add a Cost column with its own total"]},{title:"Save when ready",text:"Changes wait for Save, and Discard changes puts them back.",example:"save",demo:{steps:[{say:"Moving day. Tick two jobs: nothing is saved yet.",do:"click",target:"cell:Pack the kitchen/completed",pause:500},{say:"Moving day. Tick two jobs: nothing is saved yet.",do:"click",target:"cell:Redirect the post/completed",pause:500},{say:"Moving day. Tick two jobs: nothing is saved yet.",do:"show",target:"text:Saved: nothing yet",pause:1400},{say:"The post is not redirected yet. Discard changes puts both back.",do:"click",target:"text:Discard changes",pause:1600},{say:"Tick only the kitchen, then Save.",do:"click",target:"cell:Pack the kitchen/completed",pause:700},{say:"Tick only the kitchen, then Save.",do:"click",target:"text:Save",pause:1e3},{say:"Only the kitchen is saved.",do:"show",target:"text:Saved: Pack the kitchen",pause:2e3}]},suggestions:["Ask before saving more than three changes","Show how many changes are waiting beside the ribbon"]},{title:"In your own words",text:"Labels change every word the list shows, here for a recipe.",example:"wording",demo:{steps:[{say:"A recipe, not a to-do list: the empty row asks for a step.",do:"click",target:"cell:Add a step.../name",pause:500},{say:"A recipe, not a to-do list: the empty row asks for a step.",do:"type",text:"Wipe the steam wand",pause:300},{say:"A recipe, not a to-do list: the empty row asks for a step.",do:"press",text:"Enter",pause:1200},{say:"Pull the shot and tick it off.",do:"click",target:"cell:Pull the shot for 28 seconds/completed",pause:2200}]},suggestions:["Show the list in Czech","Call the new-item row Add an ingredient..."]}]},h={group:"Controls",title:"Checklist",lead:"A to-do list the user ticks off, renames, adds to and drags into order.",iconName:"CheckList",imports:"import { Checklist, DatasetControl, sortChecklistProvider } from '@talxis/base-controls'",knowledge:["checklist","grid","data-providers","dataset-control"],usedIn:["Launch checklist"],sections:[{title:"A list to tick off",text:"Items tick off, rename, reorder and delete, and each change saves at once.",example:"basics",demo:{steps:[{say:"The café opens soon and two of five jobs are done. Tick off the coffee machine.",do:"click",target:"cell:Order the coffee machine/completed",pause:1600},{say:"The menus go to the inspector too: drag them above the hygiene check.",do:"drag",target:"cell:Print the menus/name",by:{x:0,y:-46},pause:1800},{say:"Someone has to make the coffee: add it in the last row.",do:"click",target:"cell:Add an item.../name",pause:400},{say:"Someone has to make the coffee: add it in the last row.",do:"type",text:"Train the baristas",pause:300},{say:"Someone has to make the coffee: add it in the last row.",do:"press",text:"Enter",pause:1200},{say:"Every change saved at once, and the count above follows.",do:"show",target:"text:3 of 6 done",pause:2200}]},suggestions:["Hide the progress bar once every item is done","Start the list with every item unticked"]},{title:"Owners and due dates",text:"Other columns show beside each name, and a hook turns late dates red.",example:"columns",demo:{steps:[{say:"Two onboarding steps are overdue, so their dates are red.",do:"show",target:"cell:Set up the laptop/duedate",pause:2e3},{say:"The laptop is ready: tick it off and its date is no longer red.",do:"click",target:"cell:Set up the laptop/completed",pause:1800},{say:"The badge arrived too.",do:"click",target:"cell:Order the door badge/completed",pause:2200}]},suggestions:["Make the owner a choice of three people","Colour items due in the next three days orange"]},{title:"A list to read",text:"With no modules the list only shows its items.",example:"read-only",demo:{steps:[{say:"The fire safety check is signed off. Try to tick the first aid kit.",do:"click",target:"cell:First aid kit restocked/completed",pause:1600},{say:"It stays open, and renaming does nothing either.",do:"doubleClick",target:"cell:First aid kit restocked/name",pause:1600},{say:"No empty row offers a new item.",do:"show",target:"row:Evacuation map in every room",pause:2e3}]},suggestions:["Let the user tick items but not add or delete them"]}]},k={group:"Controls",parent:"Dataset control",title:"Extend it",lead:"Draw the records your own way, change any part through its slots, add your own commands.",iconName:"Puzzle",imports:"import { DatasetControl, IDatasetControl, MenuButton, useDataProviderEvents } from '@talxis/base-controls'",knowledge:["dataset-control","extension-model","state-and-layout"],usedIn:["Trip planner","Launch checklist"],sections:[{title:"Records your own way",text:"Any component can draw the records, and search, paging and the empty state still work.",example:"cards",demo:{steps:[{say:"Nine people as cards, six a page. The pager under them still works.",do:"click",target:'button[aria-label="Next"]',pause:1400},{say:"Who works in London? Search the cards.",do:"click",target:'input[placeholder^="Search"]',pause:200},{say:"Who works in London? Search the cards.",do:"type",text:"London",pause:200},{say:"Who works in London? Search the cards.",do:"press",text:"Enter",pause:1400},{say:"Two in London, on one page. And in Tokyo?",do:"click",target:'input[placeholder^="Search"]',pause:200},{say:"Two in London, on one page. And in Tokyo?",do:"type",text:"Tokyo",pause:200},{say:"Two in London, on one page. And in Tokyo?",do:"press",text:"Enter",pause:1e3},{say:"No one: the empty state takes the place of your cards.",do:"show",target:"text:No records found",pause:2e3}]},suggestions:["Show the department as a coloured tag on each card","Put the people with the most holiday left first"]},{title:"Change a part by its slots",text:"Call a slot's default with one prop changed: an icon, a hint, your own words.",example:"slots",demo:{highlights:[{target:'[data-icon-name="Headset"]',label:"Your icon"}],steps:[{say:"A call from Wingtip Toys. Do they have an open ticket?",do:"click",target:'input[placeholder="Ticket or customer"]',pause:200},{say:"A call from Wingtip Toys. Do they have an open ticket?",do:"type",text:"Wingtip",pause:200},{say:"A call from Wingtip Toys. Do they have an open ticket?",do:"press",text:"Enter",pause:900},{say:"None, and the empty state says so in your words.",do:"show",target:"text:No tickets match. Try a customer, such as Contoso.",pause:2e3},{say:"They meant Tailspin Toys.",do:"click",target:'input[placeholder="Ticket or customer"]',pause:200},{say:"They meant Tailspin Toys.",do:"type",text:"Tailspin",pause:200},{say:"They meant Tailspin Toys.",do:"press",text:"Enter",pause:900},{say:"One open ticket: their app crashes on start.",do:"show",target:"row:Mobile app crashes on start",pause:2e3}]},suggestions:["Show the page number in bold","Give the view switcher a tooltip"]},{title:"A command in the view menu",text:"A hook adds commands of your own under the views.",example:"view-command",demo:{steps:[{say:"How many guests can the shops seat on a Sunday? Switch to that view.",do:"click",target:'button[class*="viewSwitcher"]',pause:600},{say:"How many guests can the shops seat on a Sunday? Switch to that view.",do:"click",target:'[role=menu] ul ul [role=menuitem][aria-posinset="2"]',pause:1200},{say:"Your command sits under the views.",do:"click",target:'button[class*="viewSwitcher"]',pause:900},{say:"Your command sits under the views.",do:"click",target:"text:Summarise this view",pause:900},{say:"It reads the records the view loaded: four shops, 143 seats.",do:"show",target:"text:Open on Sunday: 4 shops, 143 seats.",pause:2200}]},suggestions:["Add a command that copies the shop names","Count the shops that deliver instead"]}]},b={group:"Controls",parent:"Dataset control",title:"Layout of your own",lead:"The control fits any width, and each view can draw its records its own way.",iconName:"GridViewSmall",imports:"import { DatasetControl, useDatasetControl, useDataProviderEvents } from '@talxis/base-controls'",knowledge:["dataset-control","state-and-layout","grid"],usedIn:["Store openings","Trip planner"],sections:[{title:"Fits a narrow screen",text:"When the header runs out of room its parts turn into icons, your own buttons too.",example:"narrow",demo:{highlights:[{target:'button[aria-label="Export"]',label:"Your button"}],steps:[{say:"At phone width the header is all icons. Tap the magnifier to search.",do:"click",target:'button[aria-label="Search records..."]',pause:900},{say:"The search box takes the whole row while you type.",do:"type",text:"Contoso",pause:200},{say:"The search box takes the whole row while you type.",do:"press",text:"Enter",pause:1200},{say:"Done: the icons come back, and a dot on the magnifier says a search is on.",do:"click",target:".ms-Slider-thumb",pause:2e3},{say:"Now give the list a desktop width.",do:"drag",target:".ms-Slider-thumb",by:{x:600,y:0},pause:1200},{say:"With room to spare, every part has its label, your Export too.",do:"show",target:"text:Export",pause:2e3}]},suggestions:["Leave Edit columns out on narrow screens","Add a Print button beside Export"]},{title:"A board for one view",text:"A view carries data of your own, here which layout draws its records.",example:"board",demo:{steps:[{say:"Monday stand-up: one lane per status, the most urgent on top.",do:"show",target:"text:Waiting on customer",pause:1600},{say:"Contoso is on the phone. Search the board.",do:"click",target:'input[placeholder^="Search"]',pause:200},{say:"Contoso is on the phone. Search the board.",do:"type",text:"Contoso",pause:200},{say:"Contoso is on the phone. Search the board.",do:"press",text:"Enter",pause:900},{say:"Two lanes are left: one new ticket, one in progress.",do:"show",target:"text:Two-factor codes arrive late",pause:1600},{say:"After the call, open the All tickets view.",do:"click",target:'button[class*="viewSwitcher"]',pause:700},{say:"After the call, open the All tickets view.",do:"click",target:"text:All tickets",pause:1200},{say:"That view draws every ticket as a grid, with the date each was opened.",do:"show",target:"header:opened",pause:2e3}]},suggestions:["Add a view that shows the tickets as a board by priority","Show the date each ticket was opened on its card"]}]},S={group:"Controls",parent:"Dataset control",title:"Views your users save",lead:"Users save views of their own and choose the view the list opens on.",iconName:"SaveAs",imports:"import { DatasetControl, createLocalStorageUserQueriesModule } from '@talxis/base-controls'",knowledge:["dataset-control","state-and-layout","data-providers"],usedIn:["Store openings"],sections:[{title:"Views users save",text:"Users save the columns they set up as a view of their own, kept where you choose.",example:"save",demo:{steps:[{say:"Anna works the queue alone, so Assigned to tells her nothing. Edit the columns.",do:"click",target:'button[aria-label="Edit columns"]',pause:900},{say:"Remove Assigned to, then save.",do:"click",target:'[data-column-name="assignee"] button[aria-label=Remove]',pause:700},{say:"Remove Assigned to, then save.",do:"click",target:"text:Save",pause:1200},{say:"To keep the layout for tomorrow, open the view menu.",do:"click",target:'button[class*="viewSwitcher"]',pause:900},{say:"Save as new view names it and lists it under My views.",do:"show",target:"text:Save as new view",pause:1600},{say:"Manage views renames and deletes the ones she has.",do:"show",target:"text:Manage views",pause:1600},{say:"Manage views renames and deletes the ones she has.",do:"press",text:"Escape",pause:400}]},suggestions:["Keep the views behind my own API instead of in the browser","Leave out Manage views"]},{title:"The view it opens on",text:"Users mark a view as their default, and the list opens on it next time.",example:"default-view",demo:{steps:[{say:"Paul runs the deliveries, yet the list opens on Sunday shops.",do:"click",target:'button[class*="viewSwitcher"]',pause:700},{say:"He picks With delivery…",do:"click",target:'[role=menu] ul ul [role=menuitem][aria-posinset="3"]',pause:1e3},{say:"…and makes it his default.",do:"click",target:'button[class*="viewSwitcher"]',pause:700},{say:"…and makes it his default.",do:"click",target:"text:Set as default",pause:900},{say:"Next morning he opens the list again.",do:"click",target:"text:Open the list again",pause:1200},{say:"It opens on With delivery, with no clicks to get there.",do:"show",target:'button[class*="viewSwitcher"]',pause:2e3}]},suggestions:["Keep the default for each user on the server","Open All shops when nothing is chosen"]},{title:"Keep the search too",text:"A saved view can keep the filter, search and sorting as well as its columns.",example:"saved-search",demo:{steps:[{say:"Every month Ines plans who covers London. Search for it.",do:"click",target:'input[placeholder^="Search"]',pause:200},{say:"Every month Ines plans who covers London. Search for it.",do:"type",text:"London",pause:200},{say:"Every month Ines plans who covers London. Search for it.",do:"press",text:"Enter",pause:1e3},{say:"Most holiday left first.",do:"click",target:"header:holiday",pause:500},{say:"Most holiday left first.",do:"click",target:"text:Sort larger to smaller",pause:1200},{say:"Rather than set this up each month, she saves it as a view.",do:"click",target:'button[class*="viewSwitcher"]',pause:900},{say:"Save as new view keeps the search and the order under a name.",do:"show",target:"text:Save as new view",pause:2500},{say:"Save as new view keeps the search and the order under a name.",do:"press",text:"Escape",pause:600}]},suggestions:["Keep the page size with the view too","Leave the search out of what a view keeps"]}]},f={group:"Controls",parent:"Dataset control",title:"Views, search and paging",lead:"Views, a search box and paging decide which records the user sees.",iconName:"Filter",imports:"import { Grid, DatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'",knowledge:["dataset-control","data-providers","state-and-layout"],usedIn:["Sales pipeline","Store openings"],sections:[{title:"Views to switch between",text:"Each view brings its own filter and columns.",example:"views",demo:{steps:[{say:"A support lead starts the day: what is urgent?",do:"click",target:"text:Open tickets",pause:700},{say:"A support lead starts the day: what is urgent?",do:"click",target:"text:High priority",pause:1300},{say:"Only the urgent tickets still open, and an Opened column to see how long they wait.",do:"show",target:"header:opened",pause:1800},{say:"Then a look at what the team closed.",do:"click",target:"text:High priority",pause:700},{say:"Then a look at what the team closed.",do:"click",target:'[role=menuitem][aria-posinset="3"]',pause:1300},{say:"Resolved tickets, with the customer back and no status to read.",do:"show",target:"header:customer",pause:1800}]},suggestions:["Add a view of the tickets assigned to Anna Novak","Open the High priority view first"]},{title:"Search the list",text:"The search box looks through the columns the provider names for search.",example:"quick-find",demo:{steps:[{say:"Out of pens? Search the stock for pen.",do:"click",target:'input[placeholder^="Search"]',pause:200},{say:"Out of pens? Search the stock for pen.",do:"type",text:"pen",pause:200},{say:"Out of pens? Search the stock for pen.",do:"press",text:"Enter",pause:1200},{say:"Nothing: search matches the start of a name.",do:"show",target:'text:0 products match "pen"',pause:1500},{say:"A star in front searches inside the name: *pen.",do:"type",text:"*pen",pause:200},{say:"A star in front searches inside the name: *pen.",do:"press",text:"Enter",pause:1200},{say:"There it is: the black gel pen.",do:"show",target:"row:Gel pen, black",pause:2e3}]},suggestions:["Search the category too","Show the search box on the left"]},{title:"Page through a long list",text:"Pages load one at a time, and the user picks how many rows a page shows.",example:"paging",demo:{steps:[{say:"64 orders, five a page. How far back do they go? Jump to the end.",do:"click",target:'button[aria-label="Last page"]',pause:1500},{say:"Thirteen pages is a lot of clicking. Open the page size.",do:"click",target:"text:61 - 64 of 64",pause:900},{say:"Show twenty a page.",do:"click",target:'[role=menuitem][aria-posinset="3"]',pause:1500},{say:"Twenty a page: four pages instead of thirteen.",do:"show",target:"text:of 64",pause:2e3}]},suggestions:["Start with 10 orders a page","Offer 50 orders a page as well"]}]},v={group:"Controls",title:"Dataset control",lead:"The frame around a list: it loads records and adds views, search, paging and commands.",iconName:"Table",imports:"import { Grid, DatasetControl } from '@talxis/base-controls'",knowledge:["dataset-control","data-providers","state-and-layout","grid"],usedIn:["Store openings","Sales pipeline","Trip planner","Launch checklist"],sections:[{title:"A list of your records",text:"Give it a data provider and something to draw the records, such as a grid.",example:"basics",suggestions:["Add a column for the ticket number","Sort the tickets by the date they were opened, oldest first"]},{title:"Parts around the records",text:"Put search, commands, messages and your own parts in the header and footer.",example:"layout",demo:{highlights:[{target:"text:of 6 selected",label:"Your own part"}],steps:[{say:"Plan a Sunday coffee tour. Two shops are picked already.",do:"show",target:"text:2 of 6 selected",pause:1200},{say:"Add Harbour Front: your count in the footer follows.",do:"click",target:"cell:Harbour Front/__checkbox__virtual",pause:1300},{say:"And the airport shop: four stops for Sunday.",do:"click",target:"cell:Airport Gate B/__checkbox__virtual",pause:1300},{say:"Dismiss the note: the list moves up to fill its place.",do:"click",target:".ms-MessageBar-dismissal",pause:1500}]},suggestions:["Show how many of the selected shops open on Sunday","Make the message a warning"]},{title:"Pick up where you left off",text:"With a state key the list keeps its search, sorting, page and selection when it reopens.",example:"state",demo:{steps:[{say:"Who has the most holiday left? Sort by it, most first.",do:"click",target:"header:holiday",pause:600},{say:"Who has the most holiday left? Sort by it, most first.",do:"click",target:"text:Sort larger to smaller",pause:1e3},{say:"Go on to page 2.",do:"click",target:'button[aria-label="Next"]',pause:1200},{say:"Close the list, as if you went to another page.",do:"click",target:"text:Close the list",pause:1e3},{say:"Come back.",do:"click",target:"text:Open the list",pause:1200},{say:"Same order, same page: nothing to set up again.",do:"show",target:"header:holiday",pause:2200}]},suggestions:["Keep the state in localStorage so it survives a page reload","Keep the grid's scroll position too"]},{title:"When the list cannot load",text:"A failed load shows the error in place of the list, with Details and Try again.",example:"load-fails",demo:{steps:[{say:"Monday, 9:00: the invoice service is down, and the list says so.",do:"show",target:"text:The invoice service did not answer.",pause:1800},{say:"The service comes back up.",do:"click",target:".ms-Toggle-background",pause:800},{say:"Try again: the invoices load in place of the error.",do:"click",target:"text:Try again",pause:1500},{say:"Try again: the invoices load in place of the error.",do:"show",target:"cell:INV-2046/amount",pause:1500}]},suggestions:["Try once more by itself before showing the error","Say the service is down for maintenance until 6 pm"]}]},C={group:"Controls",parent:"Form",title:"Forms from Dataverse FormXml",lead:"Draws a Dataverse FormXml and runs its form scripts, with no Dataverse behind it.",iconName:"Code",imports:"import { Form, IXrmFormContext, createMemoryRecord } from '@talxis/base-controls'",knowledge:["form"],sections:[{title:"Show and require a field",text:"A Dataverse script shows and requires Reason while credit is on hold.",example:"show-and-require",demo:{steps:[{say:"Litware is on credit hold, so the script shows Reason and requires it.",do:"show",target:'[data-id="cell-description"]',pause:1700},{say:"Save with no reason: the form stops it.",do:"click",target:"text:Save",pause:1800},{say:"Say why.",do:"click",target:'[data-id="cell-description"] textarea',pause:200},{say:"Say why.",do:"type",text:"Two invoices are 90 days late.",pause:300},{say:"Save again: it goes through.",do:"click",target:"text:Save",pause:1600},{say:"Once they pay, take credit off hold: the script hides Reason.",do:"click",target:"button[role=switch]",pause:2e3}]},suggestions:["Show a form notification while credit is on hold","Lock the phone number while credit is on hold"]},{title:"Check the save",text:"A Dataverse save handler refuses a website without https:// and says why.",example:"save-check",demo:{steps:[{say:"Save Fabrikam as it is.",do:"click",target:"text:Save",pause:1e3},{say:"The script's save handler refuses http:// and sets a form notification.",do:"show",target:".ms-MessageBar",pause:2e3},{say:"Make the website secure.",do:"click",target:'[data-id="cell-websiteurl"] input',pause:200},{say:"Make the website secure.",do:"type",text:"https://fabrikam.example",pause:300},{say:"Save again: the handler lets it through and clears its notification.",do:"click",target:"text:Save",pause:2400}]},suggestions:["Also refuse a phone number without a country code","Clear the notification as soon as the website changes"]}]},T={group:"Controls",parent:"Form",title:"Extend it",lead:"Every piece starts from its default: wrap it, change it, or draw it your way.",iconName:"Puzzle",imports:"import { Form, useField } from '@talxis/base-controls'",knowledge:["form","extension-model"],usedIn:["Account form"],sections:[{title:"A header over the ribbon",text:"Wrap the default ribbon with a header that follows the record.",example:"ribbon",demo:{steps:[{say:"Your header sits on the default ribbon and reads the record.",do:"show",target:".ms-Persona-primaryText",pause:1400},{say:"Adventure Works now makes its own bikes. Change the industry.",do:"click",target:"input[role=combobox]",pause:200},{say:"Adventure Works now makes its own bikes. Change the industry.",do:"type",text:"Manufacturing",pause:300},{say:"Adventure Works now makes its own bikes. Change the industry.",do:"press",text:"Enter",pause:1200},{say:"The line under the name follows. Now a new name to match…",do:"click",target:'[data-id="cell-name"] input',pause:200},{say:"The line under the name follows. Now a new name to match…",do:"type",text:"Adventure Works Cycles",pause:300},{say:"…and the header has it as soon as you leave the field.",do:"click",target:'[data-id="cell-phone"] input',pause:1400},{say:"Save from the default ribbon, still in place underneath.",do:"click",target:"text:Save",pause:1800}]},suggestions:["Add a button that clears the phone number","Show the website as a link under the name"]},{title:"A field drawn your way",text:"Draw one field your way: here a star rating bound to the record.",example:"control",demo:{steps:[{say:"Invoices now arrive on time, and the customer is delighted. Five stars.",do:"click",target:"text:5 of 5 stars",pause:900},{say:"Your stars write a plain number into the record.",do:"show",target:"text:Satisfaction in the record: 5",pause:1400},{say:"The form tracks it like any other change.",do:"show",target:"text:Unsaved changes",pause:1200},{say:"Note why.",do:"click",target:"textarea",pause:200},{say:"Note why.",do:"type",text:"Invoices now arrive on time.",pause:300},{say:"Save keeps both.",do:"click",target:"text:Save",pause:2e3}]},suggestions:["Show a smiley next to the stars for 4 or more","Lock the stars once the form is saved"]},{title:"Tabs as steps",text:"Keep the default tabs, number them and add Back and Next to make a wizard.",example:"steps",demo:{steps:[{say:"Setting up Proseware takes three steps. Next goes to step 2.",do:"click",target:"text:Next",pause:900},{say:"Lena has left. Tomás Rivera takes over, and his email comes without a domain.",do:"click",target:'[data-id="cell-contactname"] input',pause:200},{say:"Lena has left. Tomás Rivera takes over, and his email comes without a domain.",do:"type",text:"Tomás Rivera",pause:300},{say:"Lena has left. Tomás Rivera takes over, and his email comes without a domain.",do:"click",target:'[data-id="cell-email"] input',pause:200},{say:"Lena has left. Tomás Rivera takes over, and his email comes without a domain.",do:"type",text:"tomas.rivera",pause:300},{say:"On to billing, the last step, and save from there.",do:"click",target:"text:Next",pause:900},{say:"On to billing, the last step, and save from there.",do:"click",target:"text:Save",pause:1e3},{say:"Save checks every step, not just the open one: the email on step 2 stops it.",do:"show",target:".ms-MessageBar",pause:2200},{say:"Back to step 2 to finish the address.",do:"click",target:"text:Back",pause:700},{say:"Back to step 2 to finish the address.",do:"click",target:'[data-id="cell-email"] input',pause:200},{say:"Back to step 2 to finish the address.",do:"type",text:"tomas.rivera@proseware.example",pause:300},{say:"Save again: it goes through.",do:"click",target:"text:Save",pause:2e3}]},suggestions:["Turn Next into Save on the last step","Only let the user go on when the account name is filled in"]}]},x={group:"Controls",parent:"Form",title:"Fields that work together",lead:"Fields that react to each other, fill in from your code and warn in your words.",iconName:"Flow",imports:"import { Form, IFormApi, useField } from '@talxis/base-controls'",knowledge:["form"],usedIn:["Account form"],sections:[{title:"One answer changes others",text:"One answer locks, requires or shows other fields and whole sections.",example:"depends",demo:{highlights:[{target:'[data-id="cell-ponumber"]',label:"Purchase order"}],steps:[{say:"Paid by card, an order needs no purchase order, so that field is locked.",do:"show",target:'[data-id="cell-ponumber"]',pause:1600},{say:"This customer pays on invoice instead.",do:"click",target:"input[role=combobox]",pause:200},{say:"This customer pays on invoice instead.",do:"type",text:"Invoice",pause:300},{say:"This customer pays on invoice instead.",do:"press",text:"Enter",pause:600},{say:"Purchase order opens, and is now required.",do:"show",target:'[data-id="cell-ponumber"]',pause:1500},{say:"The goods go to a building site. Deliver elsewhere…",do:"click",target:"button[role=switch]",pause:600},{say:"…brings in a whole section, required too.",do:"show",target:"text:Delivery address",pause:1400},{say:"Save, and the form lists the three fields still empty.",do:"click",target:"text:Save",pause:1400},{say:"Save, and the form lists the three fields still empty.",do:"click",target:"text:Select to view them",pause:2400},{say:"Save, and the form lists the three fields still empty.",do:"click",target:"text:Select to view them",pause:600}]},suggestions:["Make the city required only when the street is filled in","Hide Purchase order completely while Payment is Card"]},{title:"Fill fields from your code",text:"Your code fills fields in through the form's API, just as if the user had typed.",example:"fill",demo:{steps:[{say:"A new customer reads out their company number. Look it up.",do:"click",target:".ms-Dropdown",pause:700},{say:"A new customer reads out their company number. Look it up.",do:"click",target:"text:Fourth Coffee Ltd (09877321)",pause:900},{say:"Your code fills five fields at once, as if they were typed.",do:"show",target:"text:Unsaved changes",pause:1600},{say:"They have just hired, so correct the staff count by hand.",do:"click",target:'[data-id="cell-employees"] input',pause:200},{say:"They have just hired, so correct the staff count by hand.",do:"type",text:"64",pause:500},{say:"Save keeps the register's data and your correction.",do:"click",target:"text:Save",pause:2e3}]},suggestions:["Add a Clear button that empties every field","Show the form's data as JSON under it with getData"]},{title:"Messages of your own",text:"Show warnings and notes of your own above the form's own errors.",example:"messages",demo:{steps:[{say:"Alpine Ski House owes more than its limit, and your warning says by how much.",do:"show",target:"text:over the credit limit",pause:1800},{say:"Finance puts credit on hold, and a note joins the warning.",do:"click",target:"button[role=switch]",pause:1e3},{say:"Two messages fold into one bar. Open it to read both.",do:"click",target:"text:Select to view them",pause:1600},{say:"Sales raises the limit to 40,000…",do:"click",target:'[data-id="cell-creditlimit"] input',pause:200},{say:"Sales raises the limit to 40,000…",do:"type",text:"40000",pause:300},{say:"…and the warning goes. The note stays while credit is on hold.",do:"click",target:'[data-id="cell-name"] input',pause:1800},{say:"Take credit off hold: nothing left to say.",do:"click",target:"button[role=switch]",pause:1800}]},suggestions:["Turn the warning into an error once the balance is twice the limit","Add a success message after every save"]}]},w={group:"Controls",parent:"Form",title:"Saving your way",lead:"Save every change as it happens, or stop a save to ask the user first.",iconName:"Save",imports:"import { Dialog, Form, useForm } from '@talxis/base-controls'",knowledge:["form"],sections:[{title:"Save as you go",text:"Every change saves on its own the moment the user leaves the field.",example:"auto",demo:{steps:[{say:"Petra was promoted. There is no Save button: just change her title.",do:"click",target:'[data-id="cell-jobtitle"] input',pause:200},{say:"Petra was promoted. There is no Save button: just change her title.",do:"type",text:"Purchasing director",pause:400},{say:"Leave the field and it saves itself.",do:"click",target:'[data-id="cell-email"] input',pause:1400},{say:"Leave the field and it saves itself.",do:"show",target:"text:Saved at",pause:1e3},{say:"Next, a private address at example.com…",do:"type",text:"petra@example.com",pause:300},{say:"…which your server refuses, and says why.",do:"click",target:'[data-id="cell-fullname"] input',pause:2200},{say:"Put her work address back: it saves, and the error goes.",do:"click",target:'[data-id="cell-email"] input',pause:200},{say:"Put her work address back: it saves, and the error goes.",do:"type",text:"petra.novotna@fabrikam.example",pause:300},{say:"Put her work address back: it saves, and the error goes.",do:"click",target:'[data-id="cell-fullname"] input',pause:2e3}]},suggestions:["Show the time of the last save in the form's ribbon","Save only after the user stops typing in Notes"]},{title:"Ask before saving",text:"A save blocker runs before every save and can wait for the user to confirm.",example:"confirm",demo:{steps:[{say:"Tailspin Toys wants 35% off its chairs. Save…",do:"click",target:"text:Save",pause:900},{say:"Your blocker holds the save and asks first.",do:"show",target:"text:Give more than 20% off?",pause:1500},{say:"Go back: nothing is saved.",do:"click",target:"text:Go back",pause:1e3},{say:"Offer 20% instead, inside the limit.",do:"click",target:'[data-id="cell-discount"] input',pause:200},{say:"Offer 20% instead, inside the limit.",do:"type",text:"20",pause:400},{say:"Save again: no question this time.",do:"click",target:"text:Save",pause:2e3}]},suggestions:["Ask only when the amount is over 10,000","Ask for a reason in the dialog and save it to a field"]}]},D={group:"Controls",title:"Form",lead:"Edits one record: the right input per field, layout, checks, unsaved changes and saving.",iconName:"Questionnaire",imports:"import { Form, createMemoryRecord } from '@talxis/base-controls'",knowledge:["form","setup"],usedIn:["Account form","Store openings"],sections:[{title:"A record you can edit",text:"Hand it a record and every field gets the input its type needs.",example:"basics",demo:{steps:[{say:"Contoso is growing. Raise its credit limit to 55,000.",do:"click",target:'[data-id="cell-creditlimit"] input',pause:200},{say:"Contoso is growing. Raise its credit limit to 55,000.",do:"type",text:"55000",pause:300},{say:"Leave the field: it shows as money, and your handler hears the change.",do:"click",target:'[data-id="cell-phone"] input',pause:1e3},{say:"Leave the field: it shows as money, and your handler hears the change.",do:"show",target:"text:Last changed field: creditlimit",pause:1200},{say:"The ribbon marks the record as changed.",do:"show",target:"text:Unsaved changes",pause:1300},{say:"Now a slip: words where a number belongs.",do:"click",target:'[data-id="cell-creditlimit"] input',pause:200},{say:"Now a slip: words where a number belongs.",do:"type",text:"a lot",pause:300},{say:"Save checks every field first, and this one is not a number.",do:"click",target:"text:Save",pause:2400}]},suggestions:["Add a website field to the form","Show the form's current values as JSON under it"]},{title:"Tabs, columns and sections",text:"Lay fields out in tabs, columns and sections, with as many cells per row as you like.",example:"layout",demo:{steps:[{say:"Summary sets Contact and Company side by side, in two columns.",do:"show",target:"text:Company",pause:1500},{say:"Fabrikam moved to Hamburg. The address is on its own tab.",do:"click",target:'[data-id="tab-header-address"]',pause:1e3},{say:"Two cells a row, the street across both, labels on top. Type the new address.",do:"click",target:'[data-id="cell-street"] input',pause:200},{say:"Two cells a row, the street across both, labels on top. Type the new address.",do:"type",text:"Am Sandtorkai 50",pause:300},{say:"Two cells a row, the street across both, labels on top. Type the new address.",do:"click",target:'[data-id="cell-postalcode"] input',pause:200},{say:"Two cells a row, the street across both, labels on top. Type the new address.",do:"type",text:"20457",pause:300},{say:"Two cells a row, the street across both, labels on top. Type the new address.",do:"click",target:'[data-id="cell-city"] input',pause:200},{say:"Two cells a row, the street across both, labels on top. Type the new address.",do:"type",text:"Hamburg",pause:600},{say:"Look back at Summary…",do:"click",target:'[data-id="tab-header-summary"]',pause:1e3},{say:"…and return: the unsaved address is still there.",do:"click",target:'[data-id="tab-header-address"]',pause:900},{say:"…and return: the unsaved address is still there.",do:"show",target:'[data-id="cell-city"] input',pause:1500}]},suggestions:["Add a third tab called Notes with a description field","Put the labels above the fields in the Contact section"]},{title:"Required fields and your rules",text:"The column says what is required. The form can require or recommend more, and add your rules.",example:"validation",demo:{steps:[{say:"Jana is a new contact. Save her as she is.",do:"click",target:"text:Save",pause:2e3},{say:"Two things stop it: no email, and a mobile without +420. Fix the mobile.",do:"click",target:'[data-id="cell-mobilephone"] input',pause:200},{say:"Two things stop it: no email, and a mobile without +420. Fix the mobile.",do:"type",text:"+420 602 123 456",pause:600},{say:"Leave the field and your rule is met. Now the email.",do:"click",target:'[data-id="cell-email"] input',pause:200},{say:"Leave the field and your rule is met. Now the email.",do:"type",text:"jana.novakova@contoso.example",pause:300},{say:"Save again: it goes through. Job title is only recommended, so empty is fine.",do:"click",target:"text:Save",pause:2400}]},suggestions:["Make the postal code required","Only accept email addresses at contoso.example"]},{title:"A save the server refuses",text:"The form saves through your API, and what your server refuses comes back as a message.",example:"saving",demo:{steps:[{say:"Northwind asks for a 60,000 credit limit.",do:"click",target:'[data-id="cell-creditlimit"] input',pause:200},{say:"Northwind asks for a 60,000 credit limit.",do:"type",text:"60000",pause:300},{say:"Save. The form waits for your server…",do:"click",target:"text:Save",pause:1200},{say:"…which refuses. The message names the field and says why.",do:"show",target:".ms-MessageBar",pause:2200},{say:"Settle for 50,000, the most you can give without finance.",do:"click",target:'[data-id="cell-creditlimit"] input',pause:200},{say:"Settle for 50,000, the most you can give without finance.",do:"type",text:"50000",pause:300},{say:"Save again.",do:"click",target:"text:Save",pause:1400},{say:"Saved, with no unsaved changes left.",do:"show",target:"text:Last save: saved",pause:1800}]},suggestions:["Save on its own after each change","Show a success message after every save"]},{title:"Read-only fields",text:"Lock any field, or all of them, and a lock shows by its label.",example:"read-only",demo:{highlights:[{target:'[data-icon-name="Lock"]',label:"Always read-only"}],steps:[{say:"Until the invoice goes out, the amount can still change.",do:"click",target:'[data-id="cell-amount"] input',pause:200},{say:"Until the invoice goes out, the amount can still change.",do:"type",text:"12980",pause:600},{say:"Send it to the customer: every field locks.",do:"click",target:"button[role=switch]",pause:1600},{say:"Each one shows a lock, like the invoice number that never opens.",do:"show",target:'[data-id="cell-amount"] input',pause:2e3}]},suggestions:["Lock the amount once the payment terms are Net 60"]}]},_={group:"Controls",parent:"Grid",title:"Editing and validation",lead:"Every cell edits with the field of its type, and hooks decide what may change and what is valid.",iconName:"Edit",imports:"import { Grid, createEditingModule, IGrid } from '@talxis/base-controls'",knowledge:["grid","extension-model","data-providers"],usedIn:["Sales pipeline","Store openings"],sections:[{title:"Check values by your own rules",text:"A validation hook marks a wrong value, and Save waits until it is fixed.",example:"validation",demo:{steps:[{say:"Contoso signed. Move the deal to Won.",do:"doubleClick",target:"cell:Contoso: CRM/stage",pause:400},{say:"Contoso signed. Move the deal to Won.",do:"type",text:"Won",pause:400},{say:"Contoso signed. Move the deal to Won.",do:"press",text:"Enter",pause:500},{say:"Your rule says a won deal is 100% sure, so its 70% is marked.",do:"show",target:"cell:Contoso: CRM/probability",pause:1600},{say:"Try to save anyway.",do:"click",target:"text:Save",pause:900},{say:"Save refuses, and the row says so.",do:"show",target:"cell:Contoso: CRM/recordSaveStatus",pause:1400},{say:"Fix it to 100.",do:"doubleClick",target:"cell:Contoso: CRM/probability",pause:400},{say:"Fix it to 100.",do:"type",text:"100",pause:300},{say:"Fix it to 100.",do:"press",text:"Enter",pause:500},{say:"Valid now, and Save goes through.",do:"click",target:"text:Save",pause:2200}]},suggestions:["Make the close date required for deals worth over 30,000","Refuse an account manager who is not on the team"]},{title:"Lock rows by a rule",text:"A lock hook decides which rows, columns or cells the user may change.",example:"locking",demo:{steps:[{say:"Northwind is still open, so its value edits as usual.",do:"doubleClick",target:"cell:Northwind/value",pause:400},{say:"Northwind is still open, so its value edits as usual.",do:"type",text:"35000",pause:300},{say:"Northwind is still open, so its value edits as usual.",do:"press",text:"Enter",pause:600},{say:"Now Northwind signs. Set its stage to Won.",do:"doubleClick",target:"cell:Northwind/stage",pause:400},{say:"Now Northwind signs. Set its stage to Won.",do:"type",text:"Won",pause:400},{say:"Now Northwind signs. Set its stage to Won.",do:"press",text:"Enter",pause:800},{say:"The rule locks the row at once: its value no longer opens.",do:"doubleClick",target:"cell:Northwind/value",pause:2200}]},suggestions:["Lock only the Value column of won deals","Lock deals that close in the past"]},{title:"Save every change at once",text:"With auto-save on, each change is saved the moment it is made.",example:"auto-save",demo:{steps:[{say:"Ines gives Ben two of her holiday days. Ben first: 4 becomes 6.",do:"doubleClick",target:"cell:Ben Carter/holiday",pause:300},{say:"Ines gives Ben two of her holiday days. Ben first: 4 becomes 6.",do:"type",text:"6",pause:300},{say:"Enter, and the footer follows the save. There is no Save button.",do:"press",text:"Enter",pause:1200},{say:"Then Ines: 3 becomes 1.",do:"doubleClick",target:"cell:Ines Costa/holiday",pause:300},{say:"Then Ines: 3 becomes 1.",do:"type",text:"1",pause:300},{say:"Then Ines: 3 becomes 1.",do:"press",text:"Enter",pause:300},{say:"Both are on the server, with nothing else to press.",do:"show",target:"text:Saved Ines Costa",pause:2e3}]},suggestions:["Show the time of the last save","Turn the saved row green for a moment"]},{title:"When your server says no",text:"When the server refuses a save, the row keeps its values and shows why.",example:"server-refusal",demo:{highlights:[{target:"cell:Team lunch/amount",label:"Policy: meals up to $150"}],steps:[{say:"Ben paid $180 for the team lunch. Claim it all.",do:"doubleClick",target:"cell:Team lunch/amount",pause:300},{say:"Ben paid $180 for the team lunch. Claim it all.",do:"type",text:"180",pause:300},{say:"Ben paid $180 for the team lunch. Claim it all.",do:"press",text:"Enter",pause:300},{say:"Save sends it to the server, which checks the policy.",do:"click",target:"text:Save",pause:1500},{say:"Refused. The row keeps $180 and its red icon says why.",do:"click",target:"cell:Team lunch/recordSaveStatus",pause:2500},{say:"Meals are paid up to $150. Dismiss it, and claim that.",do:"click",target:"text:Dismiss",pause:400},{say:"Claim the $150 the policy pays.",do:"doubleClick",target:"cell:Team lunch/amount",pause:300},{say:"Claim the $150 the policy pays.",do:"type",text:"150",pause:300},{say:"Claim the $150 the policy pays.",do:"press",text:"Enter",pause:300},{say:"Save again: the server takes it, and the icon turns green.",do:"click",target:"text:Save",pause:2200}]},suggestions:["Let a manager's claim through above the limit","Show how many claims were refused in the footer"]}]},R={group:"Controls",parent:"Grid",title:"Extend it",lead:"Change how cells and headers draw, add columns of your own, and colour cells with hooks.",iconName:"Puzzle",imports:"import { Grid, IGrid, useGridCell, useGridField } from '@talxis/base-controls'",knowledge:["grid","extension-model"],usedIn:["Sales pipeline","Store openings"],sections:[{title:"Change how values draw",text:"A column slot hands its default props back changed, and the cell keeps everything else.",example:"cell-slot",demo:{highlights:[{target:"cell:Contoso: CRM rollout/probability",label:"Your % sign"}],steps:[{say:"Your slot writes a % after every probability. Fabrikam's renewal went well: open it.",do:"doubleClick",target:"cell:Fabrikam: Support renewal/probability",pause:500},{say:"The editor still takes a plain number. Type 60.",do:"type",text:"60",pause:400},{say:"The editor still takes a plain number. Type 60.",do:"press",text:"Enter",pause:400},{say:"The slot draws the new value with its % at once.",do:"show",target:"cell:Fabrikam: Support renewal/probability",pause:1600},{say:"A slip of the finger on Northwind: 200.",do:"doubleClick",target:"cell:Northwind: Data migration/probability",pause:400},{say:"A slip of the finger on Northwind: 200.",do:"type",text:"200",pause:300},{say:"A slip of the finger on Northwind: 200.",do:"press",text:"Enter",pause:400},{say:"The cell kept its checks: over 100 is marked, % sign and all.",do:"show",target:"cell:Northwind: Data migration/probability",pause:2200}]},suggestions:["Write the probability of won deals as Won","Write each close date as the number of days left"]},{title:"A column of your own",text:"A column the provider does not have, built from the grid's cell parts, looks like every other.",example:"days-left",demo:{steps:[{say:"Due in is your own column. It says Contoso's invoice is 3 days overdue.",do:"show",target:"cell:INV-2041/duein",pause:1600},{say:"Contoso has just paid. Set the invoice to Paid.",do:"doubleClick",target:"cell:INV-2041/status",pause:400},{say:"Contoso has just paid. Set the invoice to Paid.",do:"type",text:"Paid",pause:500},{say:"Contoso has just paid. Set the invoice to Paid.",do:"press",text:"Enter",pause:500},{say:"Your column follows: a paid invoice is due in nothing.",do:"show",target:"cell:INV-2041/duein",pause:2200}]},suggestions:["Show the amount after discount","Leave the column out for paid invoices"]},{title:"A cell drawn your own way",text:"Compose a column's cell from the grid's parts and draw its value yourself: editing, checks and commands stay the grid's.",example:"progress-cell",demo:{highlights:[{target:"cell:Mobile banking app/progress",label:"Your own cell"}],steps:[{say:"Your cell draws each progress as a meter in the colour of the project's health.",do:"show",target:"cell:Payroll migration/progress",pause:1800},{say:"A hook adds a command, and your cell draws it like any other. Add 10 % to the payroll migration.",do:"click",target:'.ag-row[row-id="p2"] .ag-cell[col-id="progress"] button',pause:1600},{say:"The data warehouse is unblocked. Set its health to On track.",do:"doubleClick",target:"cell:Data warehouse/health",pause:400},{say:"The data warehouse is unblocked. Set its health to On track.",do:"type",text:"On track",pause:500},{say:"The data warehouse is unblocked. Set its health to On track.",do:"press",text:"Enter",pause:500},{say:"The meter turns green with it.",do:"show",target:"cell:Data warehouse/progress",pause:1600},{say:"Editing is the grid's own number input. Try 140.",do:"doubleClick",target:"cell:Data warehouse/progress",pause:400},{say:"Editing is the grid's own number input. Try 140.",do:"type",text:"140",pause:300},{say:"Editing is the grid's own number input. Try 140.",do:"press",text:"Enter",pause:400},{say:"The meter stops at full, and the cell keeps the grid's check: over 100 is marked.",do:"show",target:"cell:Data warehouse/progress",pause:2400}]},suggestions:["Draw the meter in grey for projects due after March","Add a command that marks the project as done"]},{title:"Colour cells and add commands",text:"Hooks tint the cells that need attention and add commands to the ones that can act.",example:"cell-hooks",demo:{highlights:[{target:"cell:SHP-10484/weight",label:"Over 20 kg"}],steps:[{say:"A hook tints parcels over 20 kg, so the loaders bring a trolley.",do:"show",target:"cell:SHP-10484/weight",pause:1400},{say:"Berlin's parcel is weighed again: 24 kg.",do:"doubleClick",target:"cell:SHP-10482/weight",pause:300},{say:"Berlin's parcel is weighed again: 24 kg.",do:"type",text:"24",pause:300},{say:"Berlin's parcel is weighed again: 24 kg.",do:"press",text:"Enter",pause:600},{say:"The tint follows the value.",do:"show",target:"cell:SHP-10482/weight",pause:1400},{say:"Another hook puts a tick on parcels in transit. Berlin's has arrived.",do:"click",target:'.ag-row[row-id="s1"] .ag-cell[col-id="status"] button',pause:800},{say:"Delivered and saved, and the tick has gone.",do:"show",target:"cell:SHP-10482/status",pause:2e3}]},suggestions:["Colour delayed shipments red across the whole row","Add Mark as delayed next to Mark as delivered"]},{title:"Headers that do more",text:"Header hooks add a tint, an icon beside the name, and commands of your own to the menu.",example:"headers",demo:{highlights:[{target:"header:reorder",label:"An icon of your own"}],steps:[{say:"Restocking day: which tech is running low? Open the Category menu.",do:"click",target:"header:category",pause:1e3},{say:"Your own Show section lists each category. Pick Only tech.",do:"click",target:"text:Only tech",pause:1200},{say:"Now sort the tinted In stock column, fewest first.",do:"click",target:"header:stock",pause:900},{say:"Now sort the tinted In stock column, fewest first.",do:"click",target:"text:Sort smaller to larger",pause:1200},{say:"The USB-C charger is down to 21, under its reorder point of 25.",do:"show",target:"cell:USB-C charger/stock",pause:2200}]},suggestions:["Show the number of products beside the Product header","Add Show to the Unit price menu, for cheap and dear products"]}]},I={group:"Controls",parent:"Grid",title:"Rows, columns and selection",lead:"Rows that grow to fit long text, columns that stay in place, and selection on your terms.",iconName:"CheckList",imports:"import { Grid, createRowSelectionModule, IGrid } from '@talxis/base-controls'",knowledge:["grid","extension-model","data-providers"],usedIn:["Sales pipeline"],sections:[{title:"Long text that wraps",text:"Multi-line text wraps in the cell, and the user can drag a row taller to read the rest.",example:"wrap",demo:{steps:[{say:"Tom left a short review on one line.",do:"show",target:"cell:Tom Hughes/comment",pause:1200},{say:"Double-click it to say more.",do:"doubleClick",target:"cell:Tom Hughes/comment",pause:500},{say:"Type a longer review.",do:"type",text:"Grinds evenly, but it is loud. My flat is small, so I grind the beans the night before and keep them in a jar.",pause:400},{say:"Enter, and the cell wraps the new text onto a second line.",do:"press",text:"Enter",pause:2e3},{say:"Past two lines it ends in an ellipsis: drag the row taller to read the rest.",do:"show",target:"cell:Jonas Becker/comment",pause:2200},{say:"Save keeps the longer review.",do:"click",target:"text:Save",pause:1200}]},suggestions:["Make each row as tall as its review","Make the Review column wider"]},{title:"Columns that stay in place",text:"Pinned columns stay at the edges while the columns between them scroll.",example:"pin",demo:{steps:[{say:"A year of sales is too wide to fit. Scroll across to December.",do:"show",target:"cell:Old Town Roastery/dec",pause:1800},{say:"Store stayed on the left, and the Year total on the right.",do:"show",target:"cell:Old Town Roastery/total",pause:1500},{say:"Back to January: the pinned columns never moved.",do:"show",target:"cell:Old Town Roastery/jan",pause:1800}]},suggestions:["Pin January on the left as well","Pin nothing on the right"]},{title:"Rows that cannot be picked",text:"A hook decides which rows may be selected: here, only open deals.",example:"pick",demo:{steps:[{say:"A call round needs every open deal. Litware is won, so its box stays empty.",do:"click",target:"cell:Litware/__checkbox__virtual",pause:1500},{say:"Tick the box in the header to pick them all.",do:"click",target:"header:__checkbox__virtual",pause:900},{say:"Nine open deals are picked. Won and lost ones are left out.",do:"show",target:"text:9 open deals picked",pause:1600},{say:"Woodgrove is lost, so it stays out too.",do:"show",target:"cell:Woodgrove/__checkbox__virtual",pause:1600}]},suggestions:["Allow at most three deals to be picked","Let only Anna Novak's deals be picked"]},{title:"One row at a time",text:"Single selection drops the row picked before, and your own part shows the one picked now.",example:"single",demo:{steps:[{say:"Who covers support this week? Pick Greta.",do:"click",target:"cell:Greta Lund/__checkbox__virtual",pause:900},{say:"Chloé is dropped, and your card shows Greta.",do:"show",target:"text:greta.lund@contoso.example",pause:1400},{say:"Greta is away. Pick Farid instead.",do:"click",target:"cell:Farid Haddad/__checkbox__virtual",pause:900},{say:"Still one row, and the card follows.",do:"show",target:"text:farid.haddad@contoso.example",pause:1800}]},suggestions:["Show the department colour on the card","Open the card in a side panel"]}]},N={group:"Controls",parent:"Grid",title:"Big data on the server",lead:"A provider over your API keeps the records on your server, and the grid asks it for each page.",iconName:"Database",imports:"import { Grid, createGroupingModule, createAggregationModule } from '@talxis/base-controls'",knowledge:["grid","data-providers","dataset-control"],sections:[{title:"Every sort is a request",text:"Sorting, filtering, search and paging go to your server, and the grid waits for each answer.",example:"requests",demo:{steps:[{say:"20,000 orders live on the server. Find Contoso's biggest one.",do:"click",target:'input[placeholder="Search records..."]',pause:300},{say:"20,000 orders live on the server. Find Contoso's biggest one.",do:"type",text:"Contoso",pause:300},{say:"The search goes to the server, and the footer shows what was asked.",do:"press",text:"Enter",pause:1800},{say:"Now sort by Amount, the largest first.",do:"click",target:"header:amount",pause:900},{say:"Now sort by Amount, the largest first.",do:"click",target:"text:Sort larger to smaller",pause:600},{say:"One more request: the server sorts all 1,974 matches, not just this page.",do:"show",target:"text:sorted by Amount descending",pause:2400}]},suggestions:["Show 100 orders a page","Open sorted by Ordered on, newest first"]},{title:"Groups that load when opened",text:"Groups fetch their rows only when they open, and their totals come from the server too.",example:"lazy-groups",demo:{steps:[{say:"Twelve countries with their totals, and not one of the 20,000 orders loaded yet.",do:"show",target:"row:Germany",pause:1800},{say:"Open Germany. Only now does the server send its orders.",do:"click",target:'.ag-row[row-id="group_Germany"] button[aria-label="Expand"]',pause:1800},{say:"Group by Status as well.",do:"click",target:"header:status",pause:900},{say:"Group by Status as well.",do:"click",target:"text:Group",pause:1600},{say:"Germany splits by status, and the server adds up each part.",do:"show",target:".ag-row-group.ag-row-level-1",pause:2200}]},suggestions:["Group by Customer inside each country","Show the average amount of each country instead of the sum"]}]},E={group:"Controls",parent:"Grid",title:"Sort, filter, group and total",lead:"Sorting, filtering, grouping and totals in the column menus, done by the provider.",iconName:"Org",imports:"import { Grid, createSortingModule, createFilteringModule, createGroupingModule, createAggregationModule } from '@talxis/base-controls'",knowledge:["grid","data-providers","dataset-control"],usedIn:["Sales pipeline"],sections:[{title:"Sort and filter by any column",text:"Each column menu sorts in the words of its type and filters by the values it holds.",example:"sorting-and-filtering",demo:{steps:[{say:"Quarter end: which deals in negotiation matter most? Open Stage.",do:"click",target:"header:stage",pause:900},{say:"Filter by the stages it holds. Tick Negotiate.",do:"click",target:"text:Filter By",pause:900},{say:"Filter by the stages it holds. Tick Negotiate.",do:"click",target:".ms-ComboBox-option:nth-child(3) label",pause:600},{say:"Close the list and apply.",do:"click",target:"text:Filter By",pause:400},{say:"Close the list and apply.",do:"click",target:"text:Apply",pause:1200},{say:"Three deals are left. Sort them by value, the biggest first.",do:"click",target:"header:value",pause:900},{say:"Three deals are left. Sort them by value, the biggest first.",do:"click",target:"text:Sort larger to smaller",pause:900},{say:"Contoso's rollout leads. The funnel and the arrow show what is applied.",do:"show",target:"cell:Contoso: CRM/value",pause:2200}]},suggestions:["Stop the Contact column from being filtered","Sort by stage, then by value"]},{title:"Open sorted and filtered",text:"Set a sort and a filter before the first load, and the headers show both from the start.",example:"open-sorted",demo:{highlights:[{target:"header:due",label:"Soonest due first"}],steps:[{say:"The list opens on what to chase: unpaid, the soonest due first.",do:"show",target:"cell:INV-2041/due",pause:1600},{say:"The funnel on Status says paid ones are hidden. Open its menu.",do:"click",target:"header:status",pause:1e3},{say:"Clear the filter.",do:"click",target:"text:Clear",pause:1200},{say:"The paid invoices are back, and the sort by due date still holds.",do:"show",target:"cell:INV-2046/status",pause:2e3}]},suggestions:["Show only the invoices of Contoso","Sort by amount, largest first"]},{title:"Groups with totals",text:"Rows fold into groups, and each group adds up the columns you total.",example:"grouping",demo:{steps:[{say:"Unused holiday is lost at the end of the year. Fold the teams to compare.",do:"click",target:'button[aria-label="Collapse one level"]',pause:1200},{say:"Each group adds up its holiday. Engineering holds the most.",do:"show",target:"cell:Engineering/holiday",pause:1600},{say:"Open it to see who.",do:"click",target:'.ag-row[row-id="group_2"] button[aria-label="Expand"]',pause:1e3},{say:"Eva alone holds 21 of its 48 days.",do:"show",target:"cell:Eva Svobodová/holiday",pause:2200}]},suggestions:["Group by office instead","Show the average holiday left in each department"]}]},P={group:"Controls",parent:"Grid",title:"Work like a spreadsheet",lead:"Select, copy, paste and fill blocks of cells, and type straight into a cell.",iconName:"ExcelDocument",imports:"import { Grid, createCellSelectionModule, createClipboardModule, createEditingModule } from '@talxis/base-controls'",knowledge:["grid","extension-model"],usedIn:["Sales pipeline"],sections:[{title:"Copy cells to Excel",text:"Drag across cells and Ctrl+C copies them with their column names, ready for any spreadsheet.",example:"copy",demo:{steps:[{say:"Head office wants the first quarter for four stores. Start at January.",do:"click",target:"cell:Old Town Roastery/jan",pause:400},{say:"Drag across three months and four stores.",do:"drag",target:"cell:Old Town Roastery/jan",by:{x:220,y:126},pause:1200},{say:"Now Ctrl+C copies the block with its month names. Paste it here or in Excel.",do:"show",target:"field:Paste here to see what you copied",pause:2400}]},suggestions:["Copy the values without the column names","Copy amounts as plain numbers, without the currency sign"]},{title:"Paste from a spreadsheet",text:"Ctrl+V writes a block into the grid, and each value is read the way its column needs.",example:"paste",suggestions:["Save each pasted row at once","Refuse a pasted price below 1.00"]},{title:"Drag a value along",text:"A fill handle copies a value into the cells it is dragged over, like in Excel.",example:"fill",demo:{steps:[{say:"The shop needs 120 hours this week, and 88 are planned.",do:"show",target:"text:of the 120 hours",pause:1400},{say:"David cannot work on Saturday. Delete clears his shift.",do:"click",target:"cell:David Kim/sat",pause:400},{say:"David cannot work on Saturday. Delete clears his shift.",do:"press",text:"Delete",pause:1400},{say:"Anna can do full days instead. Pick her Monday…",do:"click",target:"cell:Anna Novak/mon",pause:500},{say:"…and drag the corner of the cell along to Saturday.",do:"drag",target:".ag-fill-handle",by:{x:850,y:0},pause:1e3},{say:"Five shifts in one move, and the week is covered.",do:"show",target:"text:the week is covered",pause:2200}]},suggestions:["Let the handle fill only downwards","Stop a fill that takes a day past 10 hours"]},{title:"Type straight into a cell",text:"A column with one-click editing shows a field in every cell, with nothing to open first.",example:"in-cell",demo:{steps:[{say:"Riverside Kiosk now opens on Sundays. Flip its switch: nothing to open first.",do:"click",target:'.ag-row[row-id="st2"] .ag-cell[col-id="sunday"] .ms-Toggle-background',pause:1200},{say:"Harbour Front adds five seats. Click into the cell and type.",do:"click",target:'.ag-row[row-id="st4"] .ag-cell[col-id="seats"] input',pause:400},{say:"Harbour Front adds five seats. Click into the cell and type.",do:"type",text:"60",pause:300},{say:"Harbour Front adds five seats. Click into the cell and type.",do:"press",text:"Enter",pause:1e3},{say:"Both changes wait for Save in the ribbon.",do:"show",target:"text:Save",pause:2e3}]},suggestions:["Make the Delivery switch save at once","Save each change at once"]}]},L={group:"Controls",title:"Grid",lead:"A table that draws each value by its type, with editing, selection and grouping as modules.",iconName:"GridViewMedium",imports:"import { Grid, createEditingModule, createRowSelectionModule } from '@talxis/base-controls'",knowledge:["grid","dataset-control","data-providers","extension-model"],usedIn:["Store openings","Sales pipeline"],sections:[{title:"Every kind of value",text:"Each column draws by its type: coloured tags, money, dates, links and yes or no.",example:"columns",suggestions:["Add a Notes column with text on several lines","Make the Deal column narrower"]},{title:"Rows the user can edit",text:"Each cell edits with the field of its type, and changes wait for Save.",example:"editing",demo:{highlights:[{target:"cell:INV-2042/discount",label:"Over the 30% cap"}],steps:[{say:"Discounts stop at 30%, so Fabrikam's 45% is marked. Click it.",do:"click",target:"cell:INV-2042/discount",pause:600},{say:"Type over it, as in a spreadsheet: 25.",do:"press",text:"2",pause:300},{say:"Type over it, as in a spreadsheet: 25.",do:"type",text:"25",pause:300},{say:"Enter again keeps it and moves down to Northwind.",do:"press",text:"Enter",pause:1200},{say:"Northwind gets 10% too, without touching the mouse.",do:"press",text:"1",pause:300},{say:"Northwind gets 10% too, without touching the mouse.",do:"type",text:"10",pause:300},{say:"Northwind gets 10% too, without touching the mouse.",do:"press",text:"Enter",pause:900},{say:"Both changes wait for Save, which sends them together.",do:"click",target:"text:Save",pause:2e3}]},suggestions:["Save every change as soon as it is made","Refuse a discount over 10% on drafts"]},{title:"Rows the user can pick",text:"Tick boxes pick rows, and anything on the page can read what is picked.",example:"selection",demo:{steps:[{say:"One van takes 50 kg. Two parcels are on it.",do:"show",target:"text:of the van's 50 kg",pause:1500},{say:"Add Prague's 31 kg parcel.",do:"click",target:"cell:SHP-10484/__checkbox__virtual",pause:400},{say:"Too heavy, the footer says at once.",do:"show",target:"text:too heavy",pause:1600},{say:"Take Warsaw's 8.7 kg off instead.",do:"click",target:"cell:SHP-10485/__checkbox__virtual",pause:400},{say:"It fits. Anything on the page can read what is picked.",do:"show",target:"text:of the van's 50 kg",pause:2200}]},suggestions:["Let the user pick only one shipment at a time","List the destinations of the picked shipments"]}]},r=e=>`iframe[title="${e}"][style*="height"]:not([style*="height: 0px"])`,M={group:"Controls",title:"Isolated frame",lead:"Runs a control in a frame of its own, so the CSS of the page around it cannot reach it.",iconName:"Shield",imports:"import { createIsolatedComponent } from '@talxis/base-controls'",knowledge:["state-and-layout","dataset-control","grid"],sections:[{title:"The page's CSS stays out",text:"An old portal styles every div and button. The grid on the page breaks. The framed one does not.",example:"page-css",demo:{steps:[{say:"An old portal styles every div and button, and the grid on the page breaks.",do:"show",target:"header:stage",pause:2e3},{say:"The same grid in an isolated frame: the portal's CSS cannot reach it.",do:"show",target:r("Deals in an isolated frame"),pause:2200},{say:"Turn the portal's CSS off, and the grid on the page looks right again.",do:"click",target:"button[role=switch]",pause:2e3},{say:"Turn it back on: only the grid on the page changes.",do:"click",target:"button[role=switch]",pause:2200}]},suggestions:["Make the portal's CSS paint every table cell yellow","Add a quick find box to the page above both grids"]},{title:"Page state flows in as props",text:"Every prop but `frame` goes to the content, callbacks too. The page and the frame stay in step.",example:"props",demo:{steps:[{say:"The frame tells the page what it shows: six deals, two of them won.",do:"show",target:"text:The frame shows 6 deals.",pause:1800},{say:"Flip Open deals only on the page. It reaches the frame as a prop.",do:"click",target:"button[role=switch]",pause:1200},{say:"The framed grid drops the two won deals.",do:"show",target:'iframe[title="Deals the page filters"]',pause:1600},{say:"Its callback tells the page, and the page says four.",do:"show",target:"text:The frame shows 4 deals.",pause:2e3}]},suggestions:["Add a search box on the page that searches the framed grid","Show the total value of the deals in the frame on the page"]},{title:"As tall as its content, or fixed",text:"A frame grows and shrinks with what it draws. Give `frame` a `height`, and the content fills it.",example:"size",demo:{steps:[{say:"Two frames with the same four open deals. Only the right one has a height.",do:"show",target:"text:Fixed at 240 px",pause:1800},{say:"The left frame is exactly as tall as its grid.",do:"show",target:r("Deals in a frame that follows its content"),pause:1600},{say:"Bring in the won deals as well.",do:"click",target:"button[role=switch]",pause:1e3},{say:"The left frame grows to fit all eight.",do:"show",target:'iframe[title="Deals in a frame that follows its content"]',pause:1800},{say:"The right frame keeps its 240 px, and its grid scrolls inside it.",do:"show",target:'iframe[title="Deals in a frame of fixed height"]',pause:2400}]},suggestions:["Make the fixed frame 400 px tall","Show the deals as a checklist in the frame"]},{title:"Globals the frame's code reads",text:"A frame is a window of its own. `prepareWindow` puts the page's globals on it before its code runs.",example:"globals",demo:{steps:[{say:"Anna is signed in, and the portal keeps her on its window.",do:"show",target:"text:Anna Novak",pause:1600},{say:"prepareWindow hands her to the frame, which lists her two deals.",do:"show",target:r("My deals in an isolated frame"),pause:2e3},{say:"Ben signs in instead, so the portal loads a new frame.",do:"click",target:"text:Ben Carter",pause:600},{say:"prepareWindow hands the new frame Ben, and it lists his three deals.",do:"show",target:r("My deals in an isolated frame"),pause:2400}]},suggestions:["Put the portal's currency on the frame too and show it in the header","Add Chloé Martin as a third user"]}]},F={group:"Controls",parent:"Map",title:"Extend it",lead:"Add to a pin, steer the map from your own buttons and draw layers of your own inside it.",iconName:"Puzzle",imports:"import { DatasetControl, Map, useMap, useMapModule, useMapRecord, useMapRecords } from '@talxis/base-controls'",knowledge:["map","extension-model"],usedIn:["Trip planner"],sections:[{title:"Sales bubbles under pins",text:"Add to the default pin: a bubble that grows with each store's sales.",example:"bubbles",demo:{steps:[{say:"London sells the most, so its bubble is the biggest. The pin under it still opens its popup.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)",pause:2500},{say:"Cardiff sells the least: its bubble is the smallest.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(7)",pause:2500},{say:"Cardiff sells the least: its bubble is the smallest.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(7)",pause:1e3}]},suggestions:["Colour the bubbles of stores with sales under 2 million red","Show the sales as a label beside each pin"]},{title:"Your own buttons",text:"Buttons of your own fly the map to a city or fit every pin again.",example:"jump",demo:{steps:[{say:"Buttons of your own steer the map. Fly to Budapest.",do:"click",target:"text:Budapest",pause:2800},{say:"Then on to Warsaw.",do:"click",target:"text:Warsaw",pause:2800},{say:"Show all fits every pin again.",do:"click",target:"text:Show all",pause:2500}]},suggestions:["Open the city's popup after flying to it","Sort the buttons by name"]},{title:"A layer of your own",text:"Draw a layer of your own inside the map: today's deliveries, sized by order.",example:"layer",demo:{highlights:[{target:"path.leaflet-interactive:nth-of-type(7)",label:"The biggest order"}],steps:[{say:"Green circles are today's deliveries, sized by order. Open the biggest, near Leeds.",do:"click",target:"path.leaflet-interactive:nth-of-type(7)",pause:2e3},{say:"The layer is part of the map: zoom in, and the circles stay on their streets.",do:"click",target:".leaflet-control-zoom-in",pause:2e3},{say:"Switch the layer off: the deliveries go, the store pins stay.",do:"click",target:"button[role=switch]",pause:1800},{say:"And back on.",do:"click",target:"button[role=switch]",pause:1800}]},suggestions:["Colour the deliveries over £200 red","Draw a line from each delivery to its nearest store"]}]},A={group:"Controls",parent:"Map",title:"Map and list together",lead:"Whatever else sits in the dataset control works on the same records as the map.",iconName:"MapLayers",imports:"import { Grid, DatasetControl, Map, useMapModule, useMapRecords } from '@talxis/base-controls'",knowledge:["map","dataset-control","grid"],usedIn:["Store openings"],sections:[{title:"A list beside the map",text:"A grid beside the map shares its records, its search and its selection.",example:"side-by-side",demo:{steps:[{say:"Two stores are picked, and their pins are red. Tick Cologne too.",do:"click",target:"cell:Cologne Schildergasse/__checkbox__virtual",pause:1800},{say:"Click a name: the map flies there, and that store alone is picked.",do:"click",target:"text:Ghent Veldstraat",pause:2500},{say:"Search filters the list and the pins together.",do:"click",target:'input[placeholder*="Search"]',pause:300},{say:"Search filters the list and the pins together.",do:"type",text:"Antwerp",pause:300},{say:"Search filters the list and the pins together.",do:"press",text:"Enter",pause:2500}]},suggestions:["Fit the map to the selected stores when the selection changes","Show the total sales of the selected stores under the list"]},{title:"A summary of the view",text:"A summary under the map adds up the stores in view as you pan and zoom.",example:"in-view",demo:{steps:[{say:"Seven stores in view. Zoom in and watch the summary under the map.",do:"click",target:".leaflet-control-zoom-in",pause:1200},{say:"Seven stores in view. Zoom in and watch the summary under the map.",do:"click",target:".leaflet-control-zoom-in",pause:1800},{say:"Drag the map south: the count and the sales follow.",do:"drag",target:".leaflet-container",by:{x:0,y:-160},pause:2500}]},suggestions:["List the managers of the stores in view","Show the store with the highest sales in view"]}]},O={group:"Controls",parent:"Map",title:"Pins and popups",lead:"Pins and popups are slots that read the pin's record, so they can show anything it holds.",iconName:"MapPin",imports:"import { DatasetControl, Map, useMapRecord } from '@talxis/base-controls'",knowledge:["map"],usedIn:["Trip planner"],sections:[{title:"Popups of your own",text:"Compose a popup from the map's parts: a status tag and an icon per field.",example:"popups",demo:{steps:[{say:"Birmingham opens soon. Open its pin: the status is a coloured tag.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(3)",pause:2500},{say:"Glasgow is only planned. Each field has its own icon.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(5)",pause:2500},{say:"Glasgow is only planned. Each field has its own icon.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(5)",pause:1e3}]},suggestions:["Add the city to the popup with a map pin icon","Add a link in the popup footer that opens the store's website"]},{title:"Pins of your own",text:"Pins drawn from the record: the colour is the status, a star marks a flagship.",example:"pins",demo:{highlights:[{target:"text:Flagship, 500 m² or more",label:"Drawn from the record"}],steps:[{say:"Green is open, blue opens soon, grey is planned, and a star marks a flagship.",do:"show",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)",pause:2500},{say:"Open the London star: 610 m² of floor space.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)",pause:2500},{say:"Open the London star: 610 m² of floor space.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)",pause:1e3}]},suggestions:["Make the pins of planned stores grey and smaller","Show the floor space as a number inside each pin"]}]},G={group:"Controls",title:"Map",lead:"Shows records as pins on a map, each with a popup about its record.",iconName:"MapPin",imports:`import { DatasetControl, Map } from '@talxis/base-controls'
import 'leaflet/dist/leaflet.css'`,knowledge:["map","dataset-control","data-providers"],usedIn:["Trip planner","Store openings"],sections:[{title:"Records as pins",text:"Every record with a latitude and longitude is a pin, and the map fits them all in view.",example:"basics",demo:{steps:[{say:"Six capitals, six pins, and the map fits them all in view. Open Berlin.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(3)",pause:1e3},{say:"The popup shows the name, then each column that is not hidden: the country.",do:"show",target:".leaflet-popup",pause:2e3},{say:"Open Warsaw: one popup at a time, so Berlin's closes.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(4)",pause:2200},{say:"Click the pin again to close it.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(4)",pause:1200}]},suggestions:["Add Rome and Paris to the map","Show the population of each city in its popup"]},{title:"Views and search move pins",text:"The pins follow the view and the search, and the map fits whatever is left.",example:"search",demo:{steps:[{say:"Which offices are in the north? Pick the region from the views.",do:"click",target:"text:All offices",pause:800},{say:"Which offices are in the north? Pick the region from the views.",do:"click",target:"text:North region",pause:2200},{say:"Search inside it for Oslo: the map zooms to the one match.",do:"click",target:'input[placeholder*="Search"]',pause:300},{say:"Search inside it for Oslo: the map zooms to the one match.",do:"type",text:"Oslo",pause:300},{say:"Search inside it for Oslo: the map zooms to the one match.",do:"press",text:"Enter",pause:2500},{say:"Lisbon has no office, so the map keeps its view.",do:"type",text:"Lisbon",pause:300},{say:"Lisbon has no office, so the map keeps its view.",do:"press",text:"Enter",pause:2500}]},suggestions:["Add a view of the offices with more than 50 staff","Show the total staff of the offices on the map"]},{title:"Pick records on the map",text:"The map shares its selection, so a pin can add its venue to your list.",example:"selection",demo:{steps:[{say:"The roadshow starts in Prague. Open the Berlin venue.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(7)",pause:1200},{say:"Add it: its pin turns red and it joins the list below.",do:"click",target:"text:Add to the roadshow",pause:2e3},{say:"Warsaw as well.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)",pause:1e3},{say:"Warsaw as well.",do:"click",target:"text:Add to the roadshow",pause:2e3},{say:"Warsaw as well.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(6)",pause:1200}]},suggestions:["Show the total number of seats of the chosen venues","Add every venue in Germany with one button"]},{title:"Tiles of your choice",text:"Pass the tiles you like. They ignore the app theme, so this starts dark in the dark theme.",example:"tiles",demo:{steps:[{say:"The Helsinki team wants to see its harbour. Open the Helsinki pin first.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(4)",pause:1500},{say:"Switch to satellite tiles.",do:"click",target:"text:Satellite",pause:1800},{say:"New tiles mount the map again: the same pins, fitted afresh, and the popup closed.",do:"show",target:".leaflet-container",pause:2200},{say:"Back to the street map.",do:"click",target:"text:Streets",pause:1800}]},suggestions:["Add a topographic map to the choices","Remember the chosen tiles for the next visit"]}]},V={group:"Controls",parent:"Ribbon",title:"Extend it",lead:"Add commands, restyle the bar from its defaults and put any UI in a menu.",iconName:"Puzzle",imports:"import { Ribbon, IRibbonCommand, IRibbonComponents, IUiCommand } from '@talxis/base-controls'",knowledge:["ribbon","extension-model","dataset-control"],usedIn:["Store openings","Trip planner"],sections:[{title:"A command of your own",text:"Add a command to a ribbon another part of the app owns.",example:"hooks",demo:{steps:[{say:"The grid's ribbon brings Refresh. Your hook adds Export to CSV beside it.",do:"show",target:"text:Export to CSV",pause:1400},{say:"Run it. It reads the rows straight from the grid's provider.",do:"click",target:"text:Export to CSV",pause:400},{say:"Seven invoices, ready for a spreadsheet.",do:"show",target:"text:Invoice,Customer,Amount",pause:2200}]},suggestions:["Put Export first","Export only the selected invoices"]},{title:"Icons only",text:"Call the bar's default with one prop changed: every command as an icon.",example:"icon-only",demo:{steps:[{say:"One changed prop draws every command as an icon. Point at one.",do:"hover",target:'button[aria-label="Archive"]',pause:1600},{say:"Its label becomes the tooltip, and a click runs it as before.",do:"click",target:'button[aria-label="Archive"]',pause:800},{say:"Its label becomes the tooltip, and a click runs it as before.",do:"show",target:"text:last command: Archive",pause:1200},{say:"Escape puts the tooltip away.",do:"press",text:"Escape",pause:1e3}]},suggestions:["Line the commands up on the right","Show a spinner while the commands load"]},{title:"Menus of your own",text:"Put any UI in a command's menu: a colour picker, a calendar.",example:"menus",demo:{steps:[{say:"The Leeds opening is now urgent. Colour opens a swatch picker.",do:"click",target:"text:Colour",pause:900},{say:"Pick red, and the task follows.",do:"click",target:'.ms-ContextualMenu button[title="Red"]',pause:1200},{say:"It is also late. Due date opens a calendar.",do:"click",target:"text:Due date",pause:900},{say:"Move it to the 23rd.",do:"click",target:'button[aria-label="23, December, 2026"]',pause:2e3}]},suggestions:["Add a Priority menu with High, Normal and Low as a choice group","Show the picked colour as the Colour command's icon"]},{title:"The bar on its own",text:"Use the bar alone as a toolbar whose buttons stay pressed.",example:"plain-ui",demo:{steps:[{say:"Dress up the sign for the shop window. Bold stays pressed.",do:"click",target:'button[aria-label="Bold"]',pause:1e3},{say:"Italic too: each button keeps its own state.",do:"click",target:'button[aria-label="Italic"]',pause:1e3},{say:"Align is a menu that marks the current choice.",do:"click",target:"text:Align",pause:1e3},{say:"Centre the sign.",do:"click",target:"text:Centre",pause:1800}]},suggestions:["Add Underline","Disable the toolbar while the text is read-only"]}]},B={group:"Controls",parent:"Ribbon",title:"When something fails",lead:"A failing command never breaks the ribbon: the user is told, the rest carries on.",iconName:"ErrorBadge",imports:"import { Ribbon, IRibbonCommand, IRibbonComponents } from '@talxis/base-controls'",knowledge:["ribbon","extension-model"],usedIn:["Office move plan","Store openings"],sections:[{title:"A command that throws",text:"A command that throws shows its error in a dialog, and the ribbon carries on.",example:"dialog",demo:{steps:[{say:"Pay INV-2041. The bank refuses, and the error opens in a dialog: close it to go on.",do:"click",target:"text:Pay now",pause:1600},{say:"The ribbon carries on: Approve still works.",do:"click",target:"text:Approve",pause:600},{say:"The ribbon carries on: Approve still works.",do:"show",target:"text:Invoice INV-2041: Approved",pause:1800}]},suggestions:["Disable Pay now until the invoice is approved","Say which invoice could not be paid"]},{title:"Failures in the page",text:"Show failures where your page wants them, such as bars you can close.",example:"in-page",demo:{steps:[{say:"Charge the card: the bank declines it.",do:"click",target:"text:Charge the card",pause:1500},{say:"Send to the warehouse fails too: both failures stay listed.",do:"click",target:"text:Send to the warehouse",pause:1500},{say:"The rest still works.",do:"click",target:"text:Reserve stock",pause:1500},{say:"Close a failure when it is handled.",do:"click",target:".ms-MessageBar-dismissal",pause:2e3}]},suggestions:["Close each failure on its own after ten seconds","Show how many failures are open next to the order status"]},{title:"Commands that cannot load",text:"When the commands cannot load, the ribbon offers Try again in their place.",example:"load",demo:{steps:[{say:"The server is down, so the ribbon offers Try again instead of commands.",do:"show",target:"text:Try again",pause:1400},{say:"Try again while it is still down: the same answer.",do:"click",target:"text:Try again",pause:1400},{say:"Now the server is back.",do:"click",target:"text:The server answers",pause:800},{say:"Try again, and the commands load.",do:"click",target:"text:Try again",pause:2e3}]},suggestions:["Try again on its own after five seconds","Show a shorter message when the server does not answer"]}]},U={group:"Controls",parent:"Ribbon",title:"Commands that follow state",lead:"Commands that follow your state, lock when needed and report as they run.",iconName:"Sync",imports:"import { Ribbon, IRibbon, IRibbonCommand } from '@talxis/base-controls'",knowledge:["ribbon","extension-model"],usedIn:["Office move plan","Store openings"],sections:[{title:"Commands per status",text:"Reload the commands when your state changes, so each status gets its own.",example:"reload",demo:{steps:[{say:"Follow INV-2041 from draft to paid. A draft can only be sent.",do:"click",target:"text:Send",pause:1200},{say:"Sent: the ribbon reloads with what a sent invoice allows.",do:"click",target:"text:Mark as paid",pause:1200},{say:"Paid: only Start again is left.",do:"click",target:"text:Start again",pause:1200},{say:"A draft again, and Send is back.",do:"show",target:"text:Send",pause:1800}]},suggestions:["Disable every command while the invoice is paid","Add a tooltip to each command"]},{title:"Lock the ribbon",text:"Grey out every command at once while the user may not act.",example:"disabled",demo:{steps:[{say:"A colleague is editing the page, so Publish does nothing.",do:"click",target:"text:Publish",pause:1400},{say:"They have finished. Switch the lock off.",do:"click",target:"button[role=switch]",pause:1e3},{say:"The same commands work at once.",do:"click",target:"text:Publish",pause:600},{say:"The same commands work at once.",do:"show",target:"text:Last command: Publish",pause:1800}]},suggestions:["Keep Save working while the page is locked","Show who is editing the page next to the toggle"]},{title:"Show what is running",text:"The ribbon tells your page when each command starts and ends.",example:"running",demo:{steps:[{say:"Order SO-1187 is packed. Booking a courier takes a while…",do:"click",target:"text:Book a courier",pause:400},{say:"…so print the labels meanwhile. The bar lists both.",do:"click",target:"text:Print labels",pause:1e3},{say:"And email the customer.",do:"click",target:"text:Email the customer",pause:1e3},{say:"Each one writes a line as it finishes.",do:"show",target:"text:Book a courier: done",pause:2200}]},suggestions:["Show how long each command took","Lock the whole ribbon while the courier is being booked"]}]},H={group:"Controls",title:"Ribbon",lead:"A command bar your code fills, with menus, busy states and an overflow menu.",iconName:"Ribbon",imports:"import { Ribbon, IRibbonCommand } from '@talxis/base-controls'",knowledge:["ribbon","dataset-control","extension-model"],usedIn:["Store openings","Trip planner","Office move plan"],sections:[{title:"Commands and menus",text:"Commands, menus and icon-only buttons from your code; a running command greys out.",example:"basics",demo:{highlights:[{target:'button[aria-label="Print"]',label:"Icon only"}],steps:[{say:"Send quote Q-1042. It takes a second, and the command greys out meanwhile.",do:"click",target:"text:Send quote",pause:500},{say:"The line under the bar says what ran last.",do:"show",target:"text:last command: Send quote",pause:1200},{say:"The customer wants a PDF too. Download is a menu.",do:"click",target:"text:Download",pause:900},{say:"The customer wants a PDF too. Download is a menu.",do:"click",target:"text:As PDF",pause:500},{say:"Done, and the line follows.",do:"show",target:"text:last command: Download as PDF",pause:1800}]},suggestions:["Add a Delete command at the end","Add an Email option to the Download menu"]},{title:"Fits any width",text:"What does not fit goes into an overflow menu, and a disabled command says why.",example:"full-bar",demo:{steps:[{say:"Six commands, and room for all of them. Now make the page narrower.",do:"drag",target:".ms-Slider-thumb",by:{x:-250,y:0},pause:1200},{say:"What no longer fits moves into the overflow menu, Archive greyed out with it.",do:"click",target:".ms-CommandBar-overflowButton",pause:2200},{say:"The rest run from the menu as usual.",do:"click",target:"text:Version history",pause:600},{say:"The rest run from the menu as usual.",do:"show",target:"text:Last command: Version history",pause:1600}]},suggestions:["Keep Delete out of the overflow menu","Disable Delete with a reason"]},{title:"Commands for the selection",text:"Above a grid, the commands follow what is ticked.",example:"selected-records",demo:{steps:[{say:"Contoso's draft is ticked, so the ribbon offers to send 1 invoice.",do:"show",target:"text:Send 1 invoice",pause:1400},{say:"Tick Northwind's draft too, and the command counts it.",do:"click",target:"cell:INV-2039/__checkbox__virtual",pause:1200},{say:"Send both.",do:"click",target:"text:Send 2 invoices",pause:1200},{say:"All three ticked invoices are sent now, so the ribbon offers to mark them paid.",do:"show",target:"text:Mark 3 as paid",pause:2200}]},suggestions:["Add a command that deletes the selected drafts","Hide the Refresh command"]}]},z={group:"Controls",title:"Runtime",lead:"Every control runs on a runtime: an object your page can hold, call and watch.",iconName:"SyncStatus",imports:"import { DatasetControl, IDatasetControl, IGrid, IRuntime } from '@talxis/base-controls'",knowledge:["runtime","dataset-control","grid","extension-model"],usedIn:["Store openings","Sales pipeline"],sections:[{title:"Drive it from your page",text:"Your own buttons can page, search and switch the views of a control they hold.",example:"drive",demo:{highlights:[{target:"text:page 1 of 4",label:"Read from the runtime"}],steps:[{say:"The toolbar above is yours, not the control's. Next page:",do:"click",target:"text:Next page",pause:1e3},{say:"The control moves on, and your summary reads its page back.",do:"show",target:"text:page 2 of 4",pause:1400},{say:"Contoso calls about its parcels. Find Contoso searches the control.",do:"click",target:"text:Find Contoso",pause:1e3},{say:"Its own search box fills in, and three shipments fit on one page.",do:"show",target:"text:page 1 of 1",pause:1600},{say:"Then the morning check: switch its view from outside.",do:"click",target:"text:Delayed only",pause:1600},{say:"A new runtime loads the view, and your summary follows it.",do:"show",target:"text:Delayed shipments, page",pause:2e3}]},suggestions:["Add a Previous page button","Show how many shipments the view holds beside the page number"]},{title:"Watch its lifecycle",text:"Every runtime reports each step of its load, and waits for the controls inside it.",example:"events",demo:{steps:[{say:"What happens when a control reloads? Clear the log and watch.",do:"click",target:"text:Clear",pause:600},{say:"What happens when a control reloads? Clear the log and watch.",do:"click",target:"text:Reload",pause:2400},{say:"Every runtime is rebuilt: the ribbon and the grid are ready before their host.",do:"show",target:'[aria-label="Event log"]',pause:2600},{say:"Now compare a refresh.",do:"click",target:"text:Clear",pause:600},{say:"Now compare a refresh.",do:"click",target:"text:Refresh",pause:1800},{say:"One line: new data, same grid, nothing rebuilt.",do:"show",target:'[aria-label="Event log"]',pause:2200}]},suggestions:["Log when the loading spinner is shown and hidden","Log the page number each time the grid loads data"]},{title:"Reach the controls inside",text:"Reach the grid inside a dataset control and follow the rows the user clicks.",example:"children",demo:{steps:[{say:"The card is your own component. It listens to the grid inside the control.",do:"show",target:'[aria-label="Employee card"]',pause:1400},{say:"Click a person…",do:"click",target:"cell:Marta Nowak/role",pause:1600},{say:"…and the card shows who they are and since when.",do:"show",target:'[aria-label="Employee card"]',pause:1400},{say:"Another click, another person.",do:"click",target:"cell:Chloé Martin/role",pause:1800}]},suggestions:["Show the people the user ticks in place of the clicked one","Highlight the clicked person's row"]},{title:"Fail on its own",text:"A control that fails to load shows Try again in its place; the rest keeps working.",example:"failures",demo:{highlights:[{target:"text:failed",label:"Status from the runtime"}],steps:[{say:"The rates service is down, so only the grid failed. Bring it back.",do:"click",target:"text:Exchange rates",pause:1e3},{say:"Try again loads the grid alone.",do:"click",target:"text:Try again",pause:1500},{say:"The grid is ready; the dataset control never reloaded.",do:"show",target:'[aria-label="Grid status"]',pause:2e3},{say:"Now take the invoice service down.",do:"click",target:"text:Invoice service",pause:800},{say:"Reload: this time the whole control fails.",do:"click",target:"text:Reload",pause:1500},{say:"Its status says failed, and the grid is not drawn.",do:"show",target:'[aria-label="Dataset control status"]',pause:2500}]},suggestions:["Try again on its own after five seconds","Show a failed load of the invoices as a message bar with Try again"]},{title:"Work under its spinner",text:"Your code runs under the control's spinner, and a message says how it went.",example:"execute",demo:{steps:[{say:"Two orders are ticked for the 14:00 courier. Pack them.",do:"click",target:"text:Pack 2 orders",pause:300},{say:"Your code runs under the control's spinner, with your words.",do:"show",target:"text:Packing 2 orders",pause:1200},{say:"Done: both read Packed, and your notification confirms the pickup.",do:"show",target:"text:Packed 2 orders",pause:1800},{say:"The ticks are cleared, so there is nothing left to pack.",do:"show",target:"text:Pack orders",pause:1600}]},suggestions:['Ask "Pack these orders?" before packing them',"Add a button that marks the selected orders as shipped"]}]},W={group:"Controls",parent:"Task grid and Gantt",title:"People, checklists and custom columns",lead:"Give every task people, tags, a checklist and columns that users add themselves.",iconName:"People",imports:"import { TaskGrid, createMemoryLookupManyModule, createMemoryTaskChecklistModule, createMemoryCustomColumnsModule } from '@talxis/base-controls'",knowledge:["task-grid","checklist","data-providers"],usedIn:["Office move plan","Store openings"],sections:[{title:"People and tags",text:"Each task carries several people as avatars and several tags as coloured pills.",example:"people-and-tags",demo:{steps:[{say:"The flyers are late. Tag them Urgent: double-click their tags.",do:"doubleClick",target:"cell:Print the flyers/tags",pause:700},{say:"The flyers are late. Tag them Urgent: double-click their tags.",do:"type",text:"Urg",pause:800},{say:"The flyers are late. Tag them Urgent: double-click their tags.",do:"press",text:"Enter",pause:700},{say:"The flyers are late. Tag them Urgent: double-click their tags.",do:"press",text:"Escape",pause:1200},{say:"And ask Mei to help: people are picked the same way.",do:"doubleClick",target:"cell:Print the flyers/assignedto",pause:700},{say:"And ask Mei to help: people are picked the same way.",do:"type",text:"Mei",pause:800},{say:"And ask Mei to help: people are picked the same way.",do:"press",text:"Enter",pause:700},{say:"Two people on the flyers now, and two tags.",do:"press",text:"Escape",pause:2200}]},suggestions:["Add a Reviewers column that picks from the same people","Give the Social tag a darker blue"]},{title:"A checklist per task",text:"Each task shows how much of its checklist is done and opens it in a panel.",example:"checklists",demo:{highlights:[{target:"cell:Stock the minibars/checklist__virtual",label:"1 of 3 done"}],steps:[{say:"The minibars are one third done. Open the task.",do:"click",target:"text:Stock the minibars",pause:1200},{say:"Tick off the snacks.",do:"click",target:"cell:Local snacks/iscompleted",pause:1e3},{say:"Something was missing: add it at the end.",do:"click",target:"cell:Add an item.../name",pause:400},{say:"Something was missing: add it at the end.",do:"type",text:"Ice in the freezers",pause:300},{say:"Something was missing: add it at the end.",do:"press",text:"Enter",pause:1200},{say:"Close the panel: the grid now counts 2 of 4.",do:"click",target:".ms-Panel-closeButton",pause:800},{say:"Close the panel: the grid now counts 2 of 4.",do:"show",target:"cell:Stock the minibars/checklist__virtual",pause:2200}]},suggestions:["Show the task's due date at the top of the panel","Open the checklist from the Edit command in a ribbon too"]},{title:"Columns users add",text:"Users keep columns of their own on every task, with no change to the task table.",example:"custom-columns",demo:{steps:[{say:"Who builds the walls? Users can keep that in a column of their own.",do:"click",target:"text:Edit columns",pause:1e3},{say:"Pick the Supplier column.",do:"click",target:".ms-Panel input[role=combobox]",pause:500},{say:"Pick the Supplier column.",do:"type",text:"Supp",pause:800},{say:"Pick the Supplier column.",do:"press",text:"Enter",pause:800},{say:"Save: every task has it now.",do:"click",target:"text:Save",pause:1500},{say:"Type the supplier straight in.",do:"doubleClick",target:"cell:Build the walls/supplier_talxis_custom_column",pause:500},{say:"Type the supplier straight in.",do:"type",text:"Oak & Pine Ltd",pause:300},{say:"Type the supplier straight in.",do:"press",text:"Enter",pause:2200}]},suggestions:["Start with a Yes or no column called Approved","Put the Risk column before the due date"]}]},j={group:"Controls",parent:"Task grid and Gantt",title:"Extend it",lead:"Hooks and modules of your own colour the bars, build the tooltip and write on the chart.",iconName:"Puzzle",imports:"import { TaskGrid, TaskGantt, createTaskTooltipModule, IGanttModule, useGantt, useGanttService } from '@talxis/base-controls'",knowledge:["gantt","task-grid","extension-model"],usedIn:["Office move plan","Store openings"],sections:[{title:"Colour bars by a rule",text:"A hook colours each bar from its record: done is green, late is red.",example:"bar-colours",demo:{steps:[{say:"Sign the headliner: set it to 100% and its bar turns green.",do:"doubleClick",target:"cell:Sign the headliner/done",pause:500},{say:"Sign the headliner: set it to 100% and its bar turns green.",do:"type",text:"100",pause:300},{say:"Sign the headliner: set it to 100% and its bar turns green.",do:"press",text:"Enter",pause:2200},{say:"The stage hire is reopened at 80%. Its due date has passed, so it turns red.",do:"doubleClick",target:"cell:Hire the stage/done",pause:500},{say:"The stage hire is reopened at 80%. Its due date has passed, so it turns red.",do:"type",text:"80",pause:300},{say:"The stage hire is reopened at 80%. Its due date has passed, so it turns red.",do:"press",text:"Enter",pause:2500}]},suggestions:["Colour tasks that have not started grey","Make tasks due this week orange"]},{title:"A tooltip of your own",text:"The tooltip is built from its parts: status, owner, reviewer, progress and dates.",example:"tooltip",demo:{steps:[{say:"The chef interview is stuck. Hover it: status, owner and reviewer.",do:"hover",target:'.gantt_task_line[data-task-id="interview"]',pause:2500},{say:"Clara unblocks it in the grid.",do:"doubleClick",target:"cell:Chef interview/status",pause:800},{say:"Clara unblocks it in the grid.",do:"click",target:'[role=option][title="In progress"]',pause:1200},{say:"The card reads the record, so it is up to date.",do:"hover",target:'.gantt_task_line[data-task-id="interview"]',pause:2500},{say:"The card reads the record, so it is up to date.",do:"hover",target:".gantt_scale_cell",pause:800}]},suggestions:["Show how many days are left until the due date","Leave the reviewer out of the tooltip of finished tasks"]},{title:"Text on the chart",text:"A module writes each owner beside their bar and numbers the weeks.",example:"chart-text",demo:{steps:[{say:"Each bar carries its owner. Drag the south lane: Pete goes with it.",do:"drag",target:'.gantt_task_line[data-task-id="south"] .gantt_task_content',by:{x:70,y:0},pause:2200},{say:"Zoom out: the scale numbers the weeks of the plan.",do:"click",target:'[aria-label="Zoom out"]',pause:900},{say:"Zoom out: the scale numbers the weeks of the plan.",do:"click",target:'[aria-label="Zoom out"]',pause:2500}]},suggestions:["Show the % done inside each bar","Number the months of the plan instead of the weeks"]},{title:"A menu on the bars",text:"A module adds a right-click menu to the bars to add, finish and delete tasks.",example:"bar-menu",suggestions:["Add Move a week later to the menu","Leave Delete out for tasks that have subtasks"]}]},K={group:"Controls",parent:"Task grid and Gantt",title:"Planning in the chart",lead:"Turn the chart into a planning board: links, markers, days off and the project's dates.",iconName:"Calendar",imports:"import { TaskGrid, createMemoryDependenciesModule, createMemoryProjectModule, TaskGantt, createLinksModule, createMarkersModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, createTaskDrawingModule } from '@talxis/base-controls'",knowledge:["gantt","task-grid"],usedIn:["Office move plan","Store openings"],sections:[{title:"Tasks that wait",text:"Arrows link tasks that wait, and the store reschedules them and their parents when one slips.",example:"dependencies",demo:{steps:[{say:"Packing the desks runs five days late: drag its bar and watch the plan.",do:"drag",target:'.gantt_task_line[data-task-id="desks"] .gantt_task_content',by:{x:170,y:0},pause:2800},{say:"The furniture, the network and the first day wait for the desks, so they slide too.",do:"show",target:'.gantt_task_line[data-task-id="network"]',pause:2200},{say:"Pack up and Move in stretch to cover their subtasks.",do:"show",target:'.gantt_task_line[data-task-id="pack"]',pause:2200},{say:"Pull the network ahead of the furniture: it goes back to wait its turn.",do:"drag",target:'.gantt_task_line[data-task-id="network"] .gantt_task_content',by:{x:-170,y:0},pause:2800},{say:"Finish the desks in the grid.",do:"doubleClick",target:"cell:Pack the desks/done",pause:500},{say:"Finish the desks in the grid.",do:"type",text:"100",pause:300},{say:"Finish the desks in the grid.",do:"press",text:"Enter",pause:1200},{say:"Pack up rolls its % done up from its subtasks.",do:"show",target:"cell:Pack up/done",pause:2200}]},suggestions:["Colour the arrows into the first day in red","Start every new dependency from the end of the task before it"]},{title:"Markers and days off",text:"Markers flag key dates, and shaded days off keep bars clear of holidays.",example:"calendar",demo:{highlights:[{target:"text:Worktops arrive",label:"A marker"}],steps:[{say:"The cabinets start a day late: drag them, and mind the fitters' day off.",do:"drag",target:'.gantt_task_line[data-task-id="cabinets"] .gantt_task_content',by:{x:62,y:0},pause:2500},{say:"Three working days now end on Friday: the holiday does not count.",do:"show",target:'.gantt_task_line[data-task-id="cabinets"]',pause:2e3},{say:"A marker flags Monday, when the worktops arrive and their fitting starts.",do:"show",target:"text:Worktops arrive",pause:2e3},{say:"Settings hide the days off when they get in the way.",do:"click",target:"text:Settings",pause:700},{say:"Settings hide the days off when they get in the way.",do:"click",target:"text:Hide non-working days",pause:1500},{say:"Settings hide the days off when they get in the way.",do:"press",text:"Escape",pause:1500}]},suggestions:["Add a marker for the handover party the day after the handover","Make 1 January a day off every year"]},{title:"Draw tasks on the chart",text:"Click a bar to select its task, Ctrl-drag to draw a new task, Alt-drag to date one with none.",example:"drawing",demo:{highlights:[{target:"row:Write the press release",label:"No dates yet"}],steps:[{say:"Which task is that bar? Click it: the grid selects its row.",do:"click",target:'.gantt_task_line[data-task-id="reviews"]',pause:1800},{say:"Click another: the selection follows, and the line below names it.",do:"click",target:'.gantt_task_line[data-task-id="ads"]',pause:2200},{say:"Your turn: the press release has no dates. Hold Alt and drag across its row.",do:"show",target:'.gantt_task_row[data-task-id="press"]',pause:2800}]},suggestions:["Show the drawn dates in a message after each new task","Let the user select bars with Shift and a box"]},{title:"The project's own dates",text:"The project's start and end show on the timeline, so an overrun stands out.",example:"project",demo:{highlights:[{target:"text:Project end",label:"The end"}],steps:[{say:"App 2.0 has four weeks, but the release lands after Project end.",do:"show",target:'.gantt_task_line[data-task-id="launch"] .gantt_task_content',pause:2400},{say:"Drag it back inside.",do:"drag",target:'.gantt_task_line[data-task-id="launch"] .gantt_task_content',by:{x:-130,y:0},pause:1800},{say:"The store review has to come before it.",do:"drag",target:'.gantt_task_line[data-task-id="review"] .gantt_task_content',by:{x:-130,y:0},pause:1800},{say:"Every bar now ends before Project end.",do:"show",target:'.gantt_task_line[data-task-id="review"]',pause:2200}]},suggestions:["Hide the today marker","Draw the project end as a dotted red line"]}]},Y={group:"Controls",parent:"Task grid and Gantt",title:"Views and templates",lead:"Show tasks as a tree or a sorted list, start work from templates, and hide finished tasks.",iconName:"ViewList",imports:"import { TaskGrid, createMemoryTemplatesModule, PATH_COLUMN_NAME } from '@talxis/base-controls'",knowledge:["task-grid","dataset-control"],usedIn:["Office move plan","Store openings"],sections:[{title:"A tree or a flat list",text:"A view can drop the tree for one list sorted by date, with each task's path.",example:"views",demo:{steps:[{say:"What is due next? This view lists every task by date, with its path.",do:"show",target:"cell:Write the last chapter/path__virtual",pause:2200},{say:"The same tasks as a tree are one click away.",do:"click",target:"text:By due date",pause:800},{say:"The same tasks as a tree are one click away.",do:"click",target:"text:Whole plan",pause:2e3},{say:"Search for the print run: the match keeps its parent around it.",do:"click",target:'input[placeholder^="Search"]',pause:300},{say:"Search for the print run: the match keeps its parent around it.",do:"type",text:"Print",pause:300},{say:"Search for the print run: the match keeps its parent around it.",do:"press",text:"Enter",pause:2500}]},suggestions:["Add a view with only the tasks of Ruth Adler","Sort the By due date view by owner, then by due date"]},{title:"Start from a template",text:"A template adds a task and all its subtasks in one go.",example:"templates",demo:{steps:[{say:"The prototype needs testing with shoppers. Open the + on its phase.",do:"hover",target:"row:Redesign the checkout",pause:400},{say:"The prototype needs testing with shoppers. Open the + on its phase.",do:"click",target:'.ag-row[row-id="redesign"] button[data-id="addChild"]',pause:900},{say:"From template lists the plans the team keeps.",do:"click",target:"text:From template",pause:1e3},{say:"Pick the usability test: it lands under the redesign.",do:"click",target:"text:Run a usability test",pause:1800},{say:"Open it: its three steps came with it, owners and all.",do:"click",target:'[aria-label="Expand one level"], [title="Expand one level"]',pause:2500}]},suggestions:["Add a template for a card sort with three steps","Give the subtasks of a template dates a week apart"]},{title:"Finished tasks out of the way",text:"Closed tasks are greyed out and locked, and one switch hides them.",example:"finished",demo:{steps:[{say:"The walls are up and the task is closed: it no longer opens for editing.",do:"doubleClick",target:"cell:Raise the walls/owner",pause:1800},{say:"Hide the closed tasks to see only the work left.",do:"click",target:"text:Settings",pause:700},{say:"Hide the closed tasks to see only the work left.",do:"click",target:"text:Hide inactive tasks",pause:2500}]},suggestions:["Show a tick beside every closed task","Hide closed tasks when the grid loads"]}]},$={group:"Controls",title:"Task grid and Gantt",lead:"An editable tree of tasks, with a Gantt chart that draws them on a timeline.",iconName:"TimelineProgress",imports:"import { TaskGrid, TaskGantt } from '@talxis/base-controls'",knowledge:["task-grid","gantt","dataset-control"],usedIn:["Office move plan","Store openings"],sections:[{title:"Tasks as a tree",text:"Tasks nest under their parent, and every level folds away.",example:"tree",demo:{steps:[{say:"Too much detail? Fold a level and only the phases are left.",do:"click",target:'[aria-label="Collapse one level"], [title="Collapse one level"]',pause:1800},{say:"Open just the design to work on it.",do:"click",target:'.ag-row[row-id="design"] .talxis__baseControl__GroupingToggle button',pause:1800},{say:"Open one level again and the whole plan is back.",do:"click",target:'[aria-label="Expand one level"], [title="Expand one level"]',pause:2200}]},suggestions:["Open every level of the tree when it loads","Add a Priority column with Low, Normal and High"]},{title:"Add, edit and delete",text:"Users add, rename and remove tasks, and each change saves at once.",example:"editing",demo:{steps:[{say:"The casting needs a hair stylist: the + on its row adds a subtask.",do:"hover",target:"row:Cast the models",pause:400},{say:"The casting needs a hair stylist: the + on its row adds a subtask.",do:"click",target:'.ag-row[row-id="cast"] button[data-id="addChild"]',pause:900},{say:"Type its name and press Enter: it is saved at once.",do:"type",text:"Book the hair stylist",pause:300},{say:"Type its name and press Enter: it is saved at once.",do:"press",text:"Enter",pause:1800},{say:"Ana takes it on.",do:"doubleClick",target:"cell:Book the hair stylist/owner",pause:500},{say:"Ana takes it on.",do:"type",text:"Ana Lima",pause:300},{say:"Ana takes it on.",do:"press",text:"Enter",pause:2200}]},suggestions:["Add new tasks at the bottom of their parent instead of the top","Hide the Delete command in the ribbon"]},{title:"Drag to reorder",text:"Drag a task above or below another, or hold it over one to nest it.",example:"dragging",demo:{steps:[{say:"Put the travel in date order: drag the coach to the top.",do:"drag",target:"cell:Book the coach/subject",by:{x:0,y:-96},pause:1800},{say:"Then the rooms.",do:"drag",target:"cell:Book the rooms/subject",by:{x:0,y:-54},pause:1800},{say:"The dinner is part of the agenda: drag it between the agenda's tasks.",do:"drag",target:"cell:Reserve the dinner/subject",by:{x:0,y:-189},pause:2500}]},suggestions:["Show a message when a task is moved under another parent","Keep the travel tasks inside Arrange travel"]},{title:"A Gantt chart beside it",text:"Each task is a bar the user can drag, stretch and hover for details.",example:"gantt",demo:{steps:[{say:"Hover the fit-out: the tooltip has its progress, dates and length.",do:"hover",target:'.gantt_task_line[data-task-id="fitout"]',pause:2200},{say:"The sign maker is two days late: drag the signage on.",do:"drag",target:'.gantt_task_line[data-task-id="signage"] .gantt_task_content',by:{x:60,y:0},pause:2200},{say:"The fitters finish: set it to 100% in the grid, and its bar fills.",do:"doubleClick",target:"cell:Fit out the shop/done",pause:500},{say:"The fitters finish: set it to 100% in the grid, and its bar fills.",do:"type",text:"100",pause:300},{say:"The fitters finish: set it to 100% in the grid, and its bar fills.",do:"press",text:"Enter",pause:2500}]},suggestions:["Let the user draw a new task with Ctrl and drag","Give the chart more of the width"]}]},q={group:"Customise",title:"A control of your own",lead:"Build your own control on the library's runtime, with its spinner, errors and retry.",iconName:"Processing",imports:"import { Runtime, RuntimeHost, useRuntime } from '@talxis/base-controls'",knowledge:["runtime","extension-model"],sections:[{title:"Load before it draws",text:"Your runtime loads the data, and the host shows a placeholder until it is ready.",example:"loads",demo:{steps:[{say:"Pick another store: a new runtime starts to load.",do:"click",target:"text:Ghent",pause:400},{say:"The library's placeholder shows while it loads.",do:"show",target:"[role=progressbar]",pause:1600},{say:"Loaded: your component draws Ghent's week.",do:"show",target:"text:visitors on Sat",pause:1800},{say:"Load again: the runtime is made anew.",do:"click",target:'button[title="Load again"]',pause:2600}]},suggestions:["Show the average visitors a day under the busiest day","Add a fourth store, Lyon"]},{title:"Fail and try again",text:"When loading throws, the host shows the library's error with Try again.",example:"fails",demo:{steps:[{say:"Loading failed. Bring the service back…",do:"click",target:".ms-Toggle-background",pause:800},{say:"…and press Try again: a new runtime loads.",do:"click",target:"text:Try again",pause:600},{say:"The placeholder shows while it loads.",do:"show",target:"[role=progressbar]",pause:1400},{say:"Loaded: the parcel's route is drawn.",do:"show",target:"text:Out for delivery",pause:2500}]},suggestions:["Try again on its own after five seconds","Show the parcel's number above the route"]},{title:"Work under a spinner",text:"Run an action under the library's spinner, and report back in its message bar.",example:"execute",demo:{steps:[{say:"Approve the invoice.",do:"click",target:"text:Approve",pause:500},{say:"The library's spinner covers your control while it works.",do:"show",target:"text:Approving…",pause:1500},{say:"Done: a success message replaces the warning.",do:"show",target:"text:INV-2093 is approved and queued for payment.",pause:2500}]},suggestions:["Add a Reject button that asks for a reason",'Ask "Approve INV-2093?" before approving']},{title:"Change how it loads and fails",text:"Slots restyle the placeholder, the load error and failed actions.",example:"looks",demo:{steps:[{say:"The load failed as a one-line bar. Bring the calendar back…",do:"click",target:".ms-Toggle-background",pause:600},{say:"…and try again.",do:"click",target:"text:Try again",pause:500},{say:"Your placeholder says what it waits for.",do:"show",target:"text:Asking the room calendar…",pause:1500},{say:"Book 2:00 PM: someone was faster.",do:"click",target:"text:2:00 PM",pause:2e3},{say:"The failure shows in the card, not in a dialog.",do:"show",target:"text:Someone else booked it",pause:1500},{say:"Book 4:00 PM instead.",do:"click",target:"text:4:00 PM",pause:2500}]},suggestions:["Show a progress bar in place of the spinner","Show a failed booking as a warning, not an error"]}]},Q={group:"Customise",title:"Hooks",lead:"A hook changes what a control does: which rows lock, how cells look, which commands show.",iconName:"Plug",imports:"import { Grid, IGrid } from '@talxis/base-controls'",knowledge:["extension-model","grid","dataset-control","ribbon"],usedIn:["Sales pipeline","Store openings","Launch checklist"],sections:[{title:"Lock rows by a rule",text:"Row and cell hooks decide what users may change: delivered shipments lock, but not notes.",example:"lock",demo:{highlights:[{target:"cell:SH-2042/shipment",label:"Delivered: locked"}],steps:[{say:"Double-click a delivered shipment's weight: your row hook keeps it shut.",do:"doubleClick",target:"cell:SH-2042/weight"},{say:"Its notes still open: your cell hook unlocks them.",do:"doubleClick",target:"cell:SH-2044/notes",pause:500},{say:"Its notes still open: your cell hook unlocks them.",do:"type",text:"Left with the neighbour",pause:300},{say:"Its notes still open: your cell hook unlocks them.",do:"press",text:"Enter",pause:2e3}]},suggestions:["Also lock shipments whose ETA has passed","Leave the weight editable on delayed shipments only"]},{title:"Check values as they change",text:"A validation hook marks a wrong value with a reason, and Save holds the record back.",example:"validate",demo:{highlights:[{target:"cell:INV-1043/discount",label:"25%: over your limit"}],steps:[{say:"INV-1043 breaks your 15% rule. Bring it down to 10%…",do:"doubleClick",target:"cell:INV-1043/discount",pause:400},{say:"INV-1043 breaks your 15% rule. Bring it down to 10%…",do:"type",text:"10",pause:300},{say:"INV-1043 breaks your 15% rule. Bring it down to 10%…",do:"press",text:"Enter",pause:1200},{say:"Valid again. Now give INV-1045 a 30% discount…",do:"doubleClick",target:"cell:INV-1045/discount",pause:400},{say:"Valid again. Now give INV-1045 a 30% discount…",do:"type",text:"30",pause:300},{say:"Valid again. Now give INV-1045 a 30% discount…",do:"press",text:"Enter",pause:600},{say:"The hook marks it at once.",do:"show",target:"cell:INV-1045/discount",pause:2500}]},suggestions:["Refuse an invoice amount over 10,000","Refuse an issue date in the future"]},{title:"Decide what opening does",text:"Clicking a name opens the record; a hook can open your own panel in its place.",example:"open",demo:{steps:[{say:"A new hire needs Zofia's phone number. Click her name.",do:"click",target:"text:Zofia Wiśniewska",pause:600},{say:"Your hook opens your own panel in place of the record.",do:"show",target:"text:+48 512 345 678",pause:2400},{say:"Close it: the grid is just as you left it.",do:"click",target:".ms-Panel-closeButton",pause:1800}]},suggestions:["Add a Send email button to the panel","Open Finance employees in a new browser tab instead"]},{title:"Colour cells by a rule",text:"A theme hook tints any cell: sold-out products turn red, low stock turns orange.",example:"colour",demo:{steps:[{say:"Sell the last Elm desks: set the stock to 0…",do:"doubleClick",target:"cell:Elm writing desk/stock",pause:400},{say:"Sell the last Elm desks: set the stock to 0…",do:"type",text:"0",pause:300},{say:"Sell the last Elm desks: set the stock to 0…",do:"press",text:"Enter",pause:600},{say:"The colours follow the new value.",do:"show",target:"row:Elm writing desk",pause:2500}]},suggestions:["Colour products over 500 in purple","Make the whole row of a low-stock product orange"]},{title:"Add your own commands",text:"A ribbon hook changes its commands: here Mark done appears as soon as tasks are selected.",example:"ribbon",demo:{highlights:[{target:"text:Mark 2 done",label:"Added by your hook"}],steps:[{say:"Select one more task…",do:"click",target:"cell:Send the invitations/__checkbox__virtual",pause:800},{say:"The command follows the selection.",do:"show",target:"text:Mark 3 done"},{say:"Run it.",do:"click",target:"text:Mark 3 done",pause:800},{say:"Three tasks are done, and the command goes with the selection.",do:"press",text:"Escape",pause:100},{say:"Three tasks are done, and the command goes with the selection.",do:"show",target:"cell:Send the invitations/status",pause:2500}]},suggestions:["Add a Delete command for the selected tasks","Leave Mark done out while a selected task is already done"]},{title:"Take a hook off again",text:"Adding a hook returns its remover, so a rule can come and go while the grid stays.",example:"remove",demo:{steps:[{say:"Switch it off: the hook comes off.",do:"click",target:".ms-Toggle-background",pause:1800},{say:"Pick purple: a new hook goes on.",do:"click",target:'button[title="Purple"]',pause:1800},{say:"Pick orange: the purple hook is swapped out.",do:"click",target:'button[title="Orange"]',pause:2e3}]},suggestions:["Let the user type the target percentage to beat","Highlight stores under target in red instead"]}]},X={group:"Customise",title:"Languages",lead:"Translate or reword every word a control draws, with dates and money in the user's culture.",iconName:"LocaleLanguage",imports:"import { App, CZECH_LABELS, LabelsProvider } from '@talxis/base-controls'",knowledge:["localization","setup"],sections:[{title:"Switch the language",text:"Czech, Polish, Hungarian and Swedish ship with the library, with dates and money in each culture.",example:"switch",demo:{highlights:[{target:"cell:ORD-3103/total",label:"Euros in the user's format"}],steps:[{say:"Pick Magyar: words, dates and euros turn Hungarian.",do:"click",target:"text:Magyar",pause:2600},{say:"Svenska writes dates as year, month and day.",do:"click",target:"text:Svenska",pause:2600},{say:"English puts the euro sign first.",do:"click",target:"text:English",pause:2600}]},suggestions:["Start in the language the browser asks for","Remember the chosen language for the next visit"]},{title:"Forms speak it too",text:"App with a Czech culture and labels: fields and the form speak Czech, dates included.",example:"form",demo:{steps:[{say:"Switch Aktivní off: Ano becomes Ne, and the form says Neuložené změny.",do:"click",target:"[role=switch]",pause:2600},{say:"Press Uložit: it saves and says Uloženo!",do:"click",target:"text:Uložit",pause:2600}]},suggestions:["Translate the form into German","Add a Website field with a Czech label"]},{title:"Your own wording",text:"Reword just the labels you want, such as the search hint, and keep the rest.",example:"wording",demo:{highlights:[{target:"text:Reload",label:"Refresh, renamed"}],steps:[{say:"Every word here is yours. Open the Product column.",do:"click",target:"header:name",pause:1400},{say:"Pick Z first: the Sencha tea leads now.",do:"click",target:"text:Z first",pause:2e3},{say:"Your hint sits in the search box. Look for matcha.",do:"click",target:"input",pause:300},{say:"Your hint sits in the search box. Look for matcha.",do:"type",text:"matcha",pause:300},{say:"None on the shelf, and the empty grid says so your way.",do:"press",text:"Enter",pause:2600}]},suggestions:["Rename Reload to Refresh products",'Say "Nothing here yet." when the list is empty']}]},J={group:"Customise",title:"Modules",lead:"A module is a feature a control loads: switch on built-in ones, or pack your own.",iconName:"Puzzle",imports:"import { Grid, createEditingModule, IGridModule } from '@talxis/base-controls'",knowledge:["extension-model","grid","dataset-control","data-providers"],usedIn:["Sales pipeline","Store openings","Office move plan"],sections:[{title:"Switch features on and off",text:"Each grid feature is a module: the grid has only the ones you pass.",example:"built-in",demo:{steps:[{say:"Switch Grouping off: the grid loads without it.",do:"click",target:"text:Grouping",pause:2e3},{say:"Switch Totals off: the sum row goes too.",do:"click",target:"text:Totals",pause:2e3},{say:"Switch it back on: the orders group by region again.",do:"click",target:"text:Grouping",pause:2500}]},suggestions:["Switch on cell selection and copy and paste","Group the orders by customer instead"]},{title:"A module of your own",text:"Pack your hooks into one function with parameters, and pass it to any grid in your app.",example:"own",demo:{steps:[{say:"Your module locks closed tickets: double-click an agent, nothing opens.",do:"doubleClick",target:"cell:VPN drops/agent"},{say:"Its status stays open: reopen the ticket…",do:"doubleClick",target:"cell:VPN drops/status",pause:500},{say:"Its status stays open: reopen the ticket…",do:"type",text:"Open",pause:500},{say:"Its status stays open: reopen the ticket…",do:"press",text:"Enter",pause:800},{say:"Reopened, so the whole ticket can be edited again.",do:"show",target:"row:VPN drops",pause:2500}]},suggestions:["Also lock tickets opened more than 30 days ago","Leave the agent editable on finished tickets"]},{title:"A module with its own UI",text:"A module can keep state and draw in the grid: this one tracks spending against a budget.",example:"state",demo:{steps:[{say:"Book a pricier flight…",do:"doubleClick",target:"cell:Flight to the Lisbon summit/amount",pause:400},{say:"Book a pricier flight…",do:"type",text:"2900",pause:300},{say:"Book a pricier flight…",do:"press",text:"Enter",pause:600},{say:"The module hears the change: the team is over budget.",do:"show",target:"text:Over budget",pause:2500}]},suggestions:["Show what is left of the budget in the bar","Add up only the Travel expenses"]}]},Z={group:"Customise",title:"Slots",lead:"Every piece a control draws is a slot you can tweak, wrap, leave out or replace.",iconName:"Edit",imports:"import { Grid, Ribbon, useGridCell } from '@talxis/base-controls'",knowledge:["extension-model","dataset-control","grid","map"],usedIn:["Trip planner","Sales pipeline"],sections:[{title:"Change one prop",text:"Call the default with one prop changed: this ribbon draws its commands as icons.",example:"props",demo:{steps:[{say:"Same four commands, drawn as icons by your slot.",do:"show",target:'[aria-label="Download"]',pause:1600},{say:"Open the Download icon: its menu is the default one.",do:"click",target:'[aria-label="Download"]',pause:1200},{say:"Pick As CSV: the command runs as it does on the full ribbon.",do:"click",target:"text:As CSV",pause:600},{say:"Pick As CSV: the command runs as it does on the full ribbon.",do:"press",text:"Escape",pause:1800}]},suggestions:["Keep Send invoice with its text and the rest as icons","Draw Delete in red"]},{title:"Wrap the default",text:"Put the default inside your own element: each progress keeps its number and gains a bar.",example:"wrap",demo:{steps:[{say:"Set the progress to 90…",do:"doubleClick",target:"cell:Loyalty app/progress",pause:400},{say:"Set the progress to 90…",do:"type",text:"90",pause:300},{say:"The bar follows the value.",do:"press",text:"Enter",pause:2600}]},suggestions:["Turn the bar red for projects under 20%","Show the bar only for projects due this year"]},{title:"Leave a piece out",text:"A slot that returns nothing draws nothing: this paging keeps only previous and next.",example:"remove",demo:{highlights:[{target:"text:Your slots",label:"No first, last or count"}],steps:[{say:"Both pagings drive the same grid; yours only steps back and forth.",do:"show",target:'[class*=datasetControlFooterEnd] [aria-label="Next"]',pause:1600},{say:"Press Next on yours: both move to page 2.",do:"click",target:'[class*=datasetControlFooterEnd] [aria-label="Next"]',pause:2e3},{say:"Previous on the default brings both back.",do:"click",target:'[class*=datasetControlFooterStart] [aria-label="Previous"]',pause:2200}]},suggestions:["Draw previous and next with their text","Leave out the page number as well"]},{title:"Draw it your own way",text:"Replace a slot when the piece must look different: these views are tabs.",example:"tabs",demo:{steps:[{say:"Open Running late: the grid shows only late shipments.",do:"click",target:"text:Running late",pause:2400},{say:"Open Arrived: each tab is one of the control's views.",do:"click",target:"text:Arrived",pause:2400}]},suggestions:["Show how many shipments each tab holds","Draw the tabs as a row of buttons"]},{title:"A slot with hooks",text:"Return a component when a slot needs React hooks: each pin takes its store's colour.",example:"pins",demo:{steps:[{say:"Your pin reads its store's status: green is open. Click Lyon.",do:"click",target:".leaflet-marker-pane > :nth-child(1)",pause:2e3},{say:"Show only the stores still to come.",do:"click",target:"text:All stores",pause:700},{say:"Show only the stores still to come.",do:"click",target:"text:Coming soon",pause:1200},{say:"Orange is fitting out, purple is planned: each pin from its own record.",do:"show",target:".leaflet-marker-pane > :nth-child(1)",pause:2600}]},suggestions:["Make the pins of open stores bigger","Put the number of seats in the middle of each pin"]},{title:"A new cell from parts",text:"Build a new column from the grid's cell parts, and it keeps the grid's look.",example:"parts",demo:{highlights:[{target:"header:weighted",label:"Your new column"}],steps:[{say:"Set Fabrikam's probability to 90…",do:"doubleClick",target:"cell:Fabrikam/probability",pause:400},{say:"Set Fabrikam's probability to 90…",do:"type",text:"90",pause:300},{say:"Weighted value, Value times Probability, follows.",do:"press",text:"Enter",pause:2600}]},suggestions:["Show the weighted value in red below 10,000","Add a command that sets the probability to 100"]}]},ee={group:"Customise",title:"Theming",lead:"Three colours make a whole theme, and every grid, form, menu and field follows it.",iconName:"Color",imports:"import { AppThemeProvider, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'",knowledge:["theming","setup"],usedIn:["Sales pipeline","Launch checklist"],sections:[{title:"Pick a theme",text:"Pick a ready-made theme or your own accent, and the ribbon, grid, tags and form all change with it.",example:"studio",demo:{steps:[{say:"Pick Forest: the ribbon, grid, tags and form turn green.",do:"click",target:"text:Forest",pause:2e3},{say:"Midnight is a dark theme, made the same way.",do:"click",target:"text:Midnight",pause:2200},{say:"Open Custom accent to choose your own colour.",do:"click",target:"text:Custom accent",pause:900},{say:"Pick Amber: it lands on Midnight's dark background.",do:"click",target:'[aria-label="Amber"]',pause:900},{say:"Pick Amber: it lands on Midnight's dark background.",do:"press",text:"Escape",pause:2200}]},suggestions:["Add a Lagoon theme with a turquoise accent","Remember the chosen theme for the next visit"]},{title:"Light and dark",text:"A dark theme is made the same way, from a dark background and light text.",example:"dark",demo:{steps:[{say:"Switch to Light: the ribbon, grid and tags all follow.",do:"click",target:"text:Light",pause:2500},{say:"Back to Dark: the tags stay readable on both.",do:"click",target:"text:Dark",pause:2500}]},suggestions:["Follow the operating system's dark mode setting","Make the dark theme's accent a brighter green"]},{title:"Your own components",text:"Your own components read the theme too, so one card looks at home in light and dark.",example:"own-components",demo:{steps:[{say:"Your card reads its icon colour from the theme around it.",do:"show",target:'[data-icon-name="People"]',pause:1800},{say:"The brand turns berry: pick it, and both cards follow.",do:"click",target:'button[title="Berry"]',pause:2200},{say:"Teal too: the same card, light and dark, without a change to its code.",do:"click",target:'button[title="Teal"]',pause:2400}]},suggestions:["Add a count of people on site at the bottom of the card","Draw each status as a coloured dot before the name"]},{title:"One area in another theme",text:"Give one area a theme of its own, such as a red alert, and leave the rest as it is.",example:"area",demo:{steps:[{say:"SH-2041 is held in customs. The banner has a red theme of its own.",do:"show",target:"text:SH-2041 is held in Rotterdam: customs need its papers.",pause:2e3},{say:"Send the papers: the banner turns green.",do:"click",target:"text:Send papers",pause:1800},{say:"The grid below keeps the page's theme throughout.",do:"show",target:"cell:SH-2041/status",pause:2200}]},suggestions:["Use a subtle tint so the banner is a pale red","Put the grid in a dark side panel of its own"]}]},te={group:"Fields",title:"Date and time",lead:"A date, or a date and time, typed in the user's format or picked from a calendar.",iconName:"Calendar",imports:"import { DateTime } from '@talxis/base-controls'",knowledge:["form","setup","localization"],usedIn:["Store openings","Account form"],sections:[{title:"In the user's format",text:"Each user types and reads dates their own way; you always get the same `Date`.",example:"date",demo:{steps:[{say:"The London manager types 1/4/2026: the first of April.",do:"click",target:'[data-id="cell-en-GB"] input',pause:300},{say:"The London manager types 1/4/2026: the first of April.",do:"press",text:"Escape",pause:200},{say:"The London manager types 1/4/2026: the first of April.",do:"type",text:"1/4/2026",pause:600},{say:"New York reads 4/1/2026 and Prague 1. 4. 2026: the same day.",do:"click",target:'[data-id="cell-cs-CZ"] input',pause:200},{say:"New York reads 4/1/2026 and Prague 1. 4. 2026: the same day.",do:"press",text:"Escape",pause:3e3}]},suggestions:["Add a manager in Berlin","Start with no date"]},{title:"A date and a time",text:"The calendar asks for a time as well, and the input shows both.",example:"date-time",demo:{highlights:[{target:'[data-id="cell-starts"] .ms-Button [data-icon-name="Calendar"]',label:"Calendar with a time"}],steps:[{say:"The kick-off moves to the afternoon of the 18th. Open the calendar.",do:"click",target:'[data-id="cell-starts"] .ms-Button [data-icon-name="Calendar"]',pause:1e3},{say:"Pick the 18th: the time stays at 9:30 for now.",do:"click",target:"text:18",pause:1500},{say:"Type the new time under the days.",do:"click",target:".ms-Callout .ms-ComboBox input",pause:300},{say:"Type the new time under the days.",do:"type",text:"2:00 PM",pause:400},{say:"Type the new time under the days.",do:"press",text:"Enter",pause:600},{say:"Close the calendar: one value, the 18th at 2:00 PM.",do:"press",text:"Escape",pause:2500}]},suggestions:["Write the time as 9:30 AM in the card"]},{title:"Days you rule out",text:"Week days and dates you rule out are greyed out in the calendar.",example:"restricted",demo:{highlights:[{target:'[data-id="cell-delivery"] .ms-Button [data-icon-name="Calendar"]',label:"Weekends and holidays off"}],steps:[{say:"The flour arrives after Easter. Open the calendar.",do:"click",target:'[data-id="cell-delivery"] .ms-Button [data-icon-name="Calendar"]',pause:1600},{say:"Easter Monday is a bank holiday: click it, and nothing happens.",do:"click",target:"text:6",pause:1600},{say:"Tuesday the 7th is a working day: it is taken.",do:"click",target:"text:7",pause:2500}]},suggestions:["Also block Fridays","Add 25 December as a holiday"]},{title:"Validation messages",text:"Check the date your way, such as an end after the start, and show your message.",example:"validation",demo:{steps:[{say:"It ends before it starts, so your rule refuses it. Type a later end.",do:"click",target:'[data-id="cell-end"] input',pause:300},{say:"It ends before it starts, so your rule refuses it. Type a later end.",do:"press",text:"Escape",pause:200},{say:"It ends before it starts, so your rule refuses it. Type a later end.",do:"type",text:"3/20/2026",pause:400},{say:"Leave the field: the message goes and the length shows.",do:"click",target:'[data-id="cell-start"] input',pause:200},{say:"Leave the field: the message goes and the length shows.",do:"press",text:"Escape",pause:2500}]},suggestions:["Make the phase at most 30 days","Refuse a start in the past"]},{title:"Read only",text:"A read-only date drops its calendar button and keeps the user's format.",example:"read-only",demo:{steps:[{say:"Order 1042 is dispatched, so its delivery date is locked: no calendar button.",do:"show",target:'[data-id="cell-delivery"] input',pause:1800},{say:"The customer will be away on the 5th. Undo the dispatch: the button is back.",do:"click",target:'[data-id="cell-dispatched"] button',pause:1200},{say:"Open the calendar and move the delivery to the 6th.",do:"click",target:'[data-id="cell-delivery"] .ms-Button [data-icon-name="Calendar"]',pause:1200},{say:"Open the calendar and move the delivery to the 6th.",do:"click",target:"text:6",pause:1200},{say:"Dispatch it again: locked on the 6th, still in the user's format.",do:"click",target:'[data-id="cell-dispatched"] button',pause:2400}]},suggestions:["Lock the delivery date once it has passed"]},{title:"A booking window",text:"Change the date picker the field draws: here only the next 14 days can be picked.",example:"customise",demo:{highlights:[{target:'[data-id="cell-date"] .ms-Button [data-icon-name="Calendar"]',label:"Only the next 14 days"}],steps:[{say:"Book a table for four. The calendar offers only the next 14 days.",do:"click",target:'[data-id="cell-date"] .ms-Button [data-icon-name="Calendar"]',pause:1800},{say:"A greyed-out day is outside the window: click one, and nothing happens.",do:"click",target:".ms-Callout button[class*=dayButton][disabled]",pause:1600},{say:"Tonight is free: pick today, and the calendar closes on it.",do:"click",target:".ms-Callout .ms-CalendarDay-dayIsToday",pause:2500}]},suggestions:["Make the window 30 days","Start the week on Monday with `firstDayOfWeek`"]}]},ae={group:"Fields",title:"Duration",lead:"How long something takes, typed in words such as 2 hours, and handed back in minutes.",iconName:"Timer",imports:"import { Duration } from '@talxis/base-controls'",knowledge:["form","localization"],sections:[{title:"Typed in words",text:"The user types 2 hours or 45 minutes, or picks from a list; you get minutes.",example:"basics",demo:{steps:[{say:"The demo runs long: type 2 hours.",do:"click",target:'[data-id="cell-demo"] input',pause:300},{say:"The demo runs long: type 2 hours.",do:"type",text:" 2 hours",pause:400},{say:"The demo runs long: type 2 hours.",do:"press",text:"Enter",pause:200},{say:"Leave the field: 120 minutes, and the total follows.",do:"click",target:'[data-id="cell-welcome"] input',pause:200},{say:"Leave the field: 120 minutes, and the total follows.",do:"press",text:"Escape",pause:2200},{say:"Minutes work too: 45 min.",do:"click",target:'[data-id="cell-questions"] input',pause:300},{say:"Minutes work too: 45 min.",do:"type",text:" 45 min",pause:400},{say:"Minutes work too: 45 min.",do:"press",text:"Enter",pause:200},{say:"The total is now 3 hours.",do:"click",target:'[data-id="cell-welcome"] input',pause:200},{say:"The total is now 3 hours.",do:"press",text:"Escape",pause:2500}]},suggestions:["Start with no duration","Add a lunch break to the agenda"]},{title:"Working days",text:"Tell the field how many hours make a day, and 3 days means three working days.",example:"working-days",demo:{steps:[{say:"Plan five working days.",do:"click",target:'[data-id="cell-working-days"] input',pause:300},{say:"Plan five working days.",do:"type",text:" 5 days",pause:400},{say:"Plan five working days.",do:"press",text:"Enter",pause:200},{say:"Leave the field: 2400 minutes, under two 24-hour days.",do:"click",target:'[data-id="cell-calendar-days"] input',pause:200},{say:"Leave the field: 2400 minutes, under two 24-hour days.",do:"press",text:"Escape",pause:2800}]},suggestions:["Make a working day 7.5 hours"]},{title:"Your own choices",text:"Offer your own list of lengths; the user can still type any other.",example:"presets",demo:{highlights:[{target:'[data-id="cell-treatment"] .ms-ComboBox button',label:"Your slot lengths"}],steps:[{say:"A first visit needs a full hour of treatment. Open your slot lengths.",do:"click",target:'[data-id="cell-treatment"] .ms-ComboBox button',pause:1200},{say:"Pick 1 hour: the visit now runs to 10:15.",do:"click",target:"text:1 hour",pause:2e3},{say:"The exercises take 20 minutes, which is not on the list. Type it.",do:"click",target:'[data-id="cell-exercises"] input',pause:300},{say:"The exercises take 20 minutes, which is not on the list. Type it.",do:"type",text:" 20 minutes",pause:600},{say:"Leave the field: it counts like any choice, and the visit ends at 10:20.",do:"click",target:'[data-id="cell-treatment"] input',pause:200},{say:"Leave the field: it counts like any choice, and the visit ends at 10:20.",do:"press",text:"Escape",pause:2600}]},suggestions:["Offer slots from 10 minutes to 1 hour in steps of 10"]},{title:"Validation messages",text:"Check the minutes against your limits and the field shows your message.",example:"validation",demo:{steps:[{say:"Five hours is over your limit. Make it three and a half.",do:"click",target:'[data-id="cell-length"] input',pause:300},{say:"Five hours is over your limit. Make it three and a half.",do:"type",text:" 3.5 hours",pause:400},{say:"Five hours is over your limit. Make it three and a half.",do:"press",text:"Enter",pause:200},{say:"Leave the field: your message goes away.",do:"click",target:'[data-id="cell-title"] input',pause:2500}]},suggestions:["Allow workshops up to a whole day","Refuse workshops shorter than 30 minutes"]},{title:"Read only",text:"A read-only duration still reads in words.",example:"read-only",demo:{steps:[{say:"The timesheet is approved, so Jan's hours are locked.",do:"show",target:'[data-id="cell-logged"] input',pause:1800},{say:"He forgot the last 45 minutes. Reopen the timesheet.",do:"click",target:'[data-id="cell-approved"] button',pause:1200},{say:"Now the field takes text: type 3 hours.",do:"click",target:'[data-id="cell-logged"] input',pause:300},{say:"Now the field takes text: type 3 hours.",do:"type",text:" 3 hours",pause:400},{say:"Now the field takes text: type 3 hours.",do:"press",text:"Enter",pause:200},{say:"Approve it again: locked, and it still reads 3 hours.",do:"click",target:'[data-id="cell-approved"] button',pause:2400}]},suggestions:["Add a second task and a read-only total for the week"]},{title:"Your own unit words",text:"Teach the field more unit words, such as h and m.",example:"unit-words",demo:{steps:[{say:"Type the short way: 3 h.",do:"click",target:'[data-id="cell-flight"] input',pause:300},{say:"Type the short way: 3 h.",do:"type",text:" 3 h",pause:400},{say:"Type the short way: 3 h.",do:"press",text:"Enter",pause:200},{say:"It reads 3 hours. Now 20 m.",do:"click",target:'[data-id="cell-train"] input',pause:300},{say:"It reads 3 hours. Now 20 m.",do:"type",text:" 20 m",pause:400},{say:"It reads 3 hours. Now 20 m.",do:"press",text:"Enter",pause:200},{say:"That is 20 minutes.",do:"click",target:'[data-id="cell-flight"] input',pause:200},{say:"That is 20 minutes.",do:"press",text:"Escape",pause:2500}]},suggestions:["Also accept the Czech words hodina and hodiny"]},{title:"Change the list",text:"Change the drop-down the field draws: here a hint and the minutes beside each choice.",example:"customise",demo:{highlights:[{target:'[data-id="cell-baking"] .ms-ComboBox button',label:"Choices with minutes"}],steps:[{say:"How long does the loaf bake? Your hint says what to type.",do:"show",target:'[data-id="cell-baking"] input',pause:1800},{say:"Open the list: your minutes sit beside each choice.",do:"click",target:'[data-id="cell-baking"] .ms-ComboBox button',pause:1800},{say:"Three quarters of an hour it is: pick 45 minutes.",do:"click",target:"text:45 minutes",pause:2400}]},suggestions:["Show the choices in bold","Make the list wider than the field with `dropdownWidth`"]}]},ne={group:"Fields",title:"Lookup",lead:"A search box that picks records from your other tables, one or many.",iconName:"Search",imports:"import { Lookup } from '@talxis/base-controls'",knowledge:["form","setup"],sections:[{title:"Search and pick",text:"The user types, `onSearch` returns the matching records, and you get the one they pick.",example:"basics",suggestions:["Only find customers whose name starts with what the user typed","Show at most three results"],demo:{steps:[{say:"Contoso Coffee is the customer. Remove it to pick another.",do:"hover",target:".talxis__lookupControl",pause:600},{say:"Contoso Coffee is the customer. Remove it to pick another.",do:"click",target:'.talxis__lookupControl [data-icon-name="Cancel"]',pause:1200},{say:"Type to search: onSearch returns the matches.",do:"click",target:".ms-BasePicker-input",pause:200},{say:"Type to search: onSearch returns the matches.",do:"type",text:"north",pause:1500},{say:"Pick Northwind Traders.",do:"click",target:"text:Northwind Traders",pause:200},{say:"The field reports the record, and the city follows.",do:"click",target:'[data-id="cell-ships-to"]',pause:2e3}]}},{title:"Several tables at once",text:"One field can search companies and people, and the user narrows it to one table.",example:"tables",suggestions:["Add a Lead table"],demo:{steps:[{say:"Blue Yonder Airlines is the customer. Remove it.",do:"hover",target:".talxis__lookupControl",pause:600},{say:"Blue Yonder Airlines is the customer. Remove it.",do:"click",target:'.talxis__lookupControl [data-icon-name="Cancel"]',pause:1e3},{say:"Click the field: companies and people together.",do:"click",target:".ms-BasePicker-input",pause:2e3},{say:"Narrow it to people.",do:"click",target:".ms-Callout .ms-Link:last-child",pause:1500},{say:"Pick Lidia Holloway: a person is the customer now.",do:"click",target:"text:Lidia Holloway",pause:2200}]}},{title:"Many records",text:"Let the user pick any number of records; each one shows as a pill.",example:"multiple",suggestions:["Allow at most five attendees"],demo:{steps:[{say:"Ravi is on leave for the review. Remove his pill.",do:"click",target:'.TALXIS__input-buttons__root:has(button[title="Ravi Patel"]) [data-icon-name="Cancel"]',pause:1400},{say:"Sofia covers for him. Search for her.",do:"click",target:".ms-BasePicker-input",pause:300},{say:"Sofia covers for him. Search for her.",do:"type",text:"sof",pause:1200},{say:"Pick her: three attendees again, each a pill.",do:"click",target:"text:Sofia Rossi",pause:2600}]}},{title:"Create and open records",text:"New record and a click on a pill open your own form, and what it saves is picked.",example:"navigation",suggestions:["Ask for the supplier's category as well"],demo:{steps:[{say:"Click a supplier: your own form opens.",do:"hover",target:"text:Litware Paper",pause:300},{say:"Click a supplier: your own form opens.",do:"click",target:"text:Litware Paper",pause:1800},{say:"Close it.",do:"click",target:"text:Close",pause:600},{say:"Click the field: New record sits above the results.",do:"click",target:".ms-BasePicker-input",pause:1500},{say:"Create a supplier.",do:"click",target:"text:New record",pause:1e3},{say:"Name it.",do:"type",text:"Proseware",pause:600},{say:"Save: the new supplier is picked.",do:"click",target:"text:Save",pause:2200}]}},{title:"A required record",text:"Hand back an error message and the field shows it until the user picks a record.",example:"validation",suggestions:["Refuse Contoso Freight: it does not ship abroad"],demo:{steps:[{say:"The shipment cannot leave without a carrier.",do:"show",target:"text:Choose who delivers this shipment.",pause:1600},{say:"Search for Speedy Post: no such carrier, and the list says so.",do:"click",target:".ms-BasePicker-input",pause:300},{say:"Search for Speedy Post: no such carrier, and the list says so.",do:"type",text:"speedy",pause:1800},{say:"Try wing instead.",do:"type",text:"wing",pause:1e3},{say:"Pick Wingtip Express: your message goes.",do:"click",target:"text:Wingtip Express",pause:600},{say:"Pick Wingtip Express: your message goes.",do:"click",target:"text:Shipment SH-7781",pause:2e3}]}},{title:"Read only",text:"A locked field still shows the record, but the user cannot search or remove it.",example:"read-only",demo:{steps:[{say:"The claim is approved, so Grace is locked in: no search, no cross.",do:"hover",target:".talxis__lookupControl",pause:1800},{say:"Grace is away. Reopen the claim.",do:"click",target:".ms-Toggle button",pause:900},{say:"Now she can be removed, and Lukas searched for.",do:"hover",target:".talxis__lookupControl",pause:400},{say:"Now she can be removed, and Lukas searched for.",do:"click",target:'.talxis__lookupControl [data-icon-name="Cancel"]',pause:600},{say:"Now she can be removed, and Lukas searched for.",do:"type",text:"luk",pause:900},{say:"Now she can be removed, and Lukas searched for.",do:"click",target:"text:Lukas Novak",pause:500},{say:"Approve it again: Lukas is locked in.",do:"click",target:".ms-Toggle button",pause:2400}]}},{title:"Change what it draws",text:"Add icons, details and colour to the results and the pill the lookup draws.",example:"customise",suggestions:["Use a light green pill instead","Show the price only, without the code"],demo:{steps:[{say:"Remove the headset to see the catalogue.",do:"hover",target:".talxis__lookupControl",pause:600},{say:"Remove the headset to see the catalogue.",do:"click",target:'.talxis__lookupControl [data-icon-name="Cancel"]',pause:1e3},{say:"Each product has an icon, a code and a price.",do:"click",target:".ms-BasePicker-input",pause:2200},{say:"Pick the webcam: its pill keeps the icon, on your colour.",do:"click",target:"text:Webcam HD",pause:2200}]}}]},oe={group:"Fields",title:"Multi-select option set",lead:"A drop-down for any number of values from a fixed list, such as tags or days.",iconName:"MultiSelect",imports:"import { MultiSelectOptionSet } from '@talxis/base-controls'",knowledge:["form","theming"],sections:[{title:"Pick several options",text:"The user ticks as many options as they like; you get the number of each one.",example:"basics",suggestions:["Start with English only","List the chosen languages under the field"],demo:{steps:[{say:"Sofia passes her French exam. Open her languages.",do:"click",target:'[data-icon-name="ChevronDown"]',pause:900},{say:"Tick French: the list stays open for the next one.",do:"click",target:"text:French",pause:1200},{say:"Japanese too: type J, and Enter ticks what it finds.",do:"type",text:"J",pause:700},{say:"Japanese too: type J, and Enter ticks what it finds.",do:"press",text:"Enter",pause:1200},{say:"Close the list: four languages, in the order of the list.",do:"press",text:"Escape",pause:2400}]}},{title:"Coloured pills",text:"Give each option a colour and every pick shows as a pill in it.",example:"colours",suggestions:["Use softer colours","Add a Nut-free tag"],demo:{steps:[{say:"The chef swaps in chickpea flour, so the curry is gluten-free now.",do:"click",target:'[data-icon-name="ChevronDown"]',pause:1200},{say:"Tick Gluten-free: the option keeps its colour in the list.",do:"click",target:"text:Gluten-free",pause:1e3},{say:"Close the list: a new orange pill joins the others.",do:"press",text:"Escape",pause:600},{say:"Close the list: a new orange pill joins the others.",do:"show",target:".talxis__multiSelectOptionSet__colorfulOptions",pause:2200}]}},{title:"Rules on the picks",text:"Check the picks and hand back an error message; here three days at most.",example:"validation",suggestions:["Require exactly two days","Refuse Monday: the farm is closed"],demo:{steps:[{say:"The farm delivers three days a week at most, and four are ticked.",do:"click",target:'[data-icon-name="ChevronDown"]',pause:1400},{say:"Untick Friday: your rule passes and the message goes.",do:"click",target:"text:Friday",pause:1600},{say:"Close the list: Monday to Wednesday it is.",do:"press",text:"Escape",pause:2200}]}},{title:"Read only",text:"A locked field still shows every pick, but its list does not open.",example:"read-only",demo:{steps:[{say:"An audited supplier is locked: click, and no list opens.",do:"click",target:".ms-ComboBox",pause:1400},{say:"The organic audit passed. Unlock the supplier.",do:"click",target:".ms-Toggle button",pause:800},{say:"Now the list opens. Tick Organic.",do:"click",target:'[data-icon-name="ChevronDown"]',pause:800},{say:"Now the list opens. Tick Organic.",do:"click",target:"text:Organic",pause:1e3},{say:"Close the list and lock it again: three certificates, read only.",do:"press",text:"Escape",pause:300},{say:"Close the list and lock it again: three certificates, read only.",do:"click",target:".ms-Toggle button",pause:2200}]}},{title:"Shortcuts in the list",text:"Add buttons under the options that pick several at once.",example:"customise",suggestions:["Add a None button that clears the days","Close the list after a shortcut is used"],demo:{steps:[{say:"The pop-up store opens on weekdays for the winter. Open the days.",do:"click",target:'[data-icon-name="ChevronDown"]',pause:1400},{say:"Your Weekdays button sits under the options. One click swaps all seven.",do:"click",target:"text:Weekdays",pause:1800},{say:"Close the list: Monday to Friday.",do:"press",text:"Escape",pause:2200}]}}]},re={group:"Fields",title:"Number and currency",lead:"Numbers and money, typed in the user's own format and handed back as plain numbers.",iconName:"NumberField",imports:"import { Decimal } from '@talxis/base-controls'",knowledge:["form","setup","localization"],usedIn:["Account form"],sections:[{title:"In the user's format",text:"Each user types and reads numbers their own way; you always get the same number.",example:"basics",demo:{steps:[{say:"Type a weight the German way: 2.499,9.",do:"click",target:'[data-id="cell-de-DE"] input',pause:300},{say:"Type a weight the German way: 2.499,9.",do:"type",text:"2.499,9",pause:500},{say:"Leave the field: each user reads it their way, and you get 2499.9.",do:"click",target:'[data-id="cell-en-US"] input',pause:3e3}]},suggestions:["Add a French field","Show three decimal places"]},{title:"Spin buttons",text:"Whole numbers can get up and down buttons, and the arrow keys step them too.",example:"whole-number",demo:{highlights:[{target:'[data-id="cell-tickets"] [data-icon-name="ChevronUpSmall"]',label:"Step up or down"}],steps:[{say:"Add a ticket.",do:"click",target:'[data-id="cell-tickets"] [data-icon-name="ChevronUpSmall"]',pause:800},{say:"And another: the total follows.",do:"click",target:'[data-id="cell-tickets"] [data-icon-name="ChevronUpSmall"]',pause:1200},{say:"The arrow keys step it too.",do:"click",target:'[data-id="cell-tickets"] input',pause:300},{say:"The arrow keys step it too.",do:"press",text:"ArrowDown",pause:2e3}]},suggestions:["Never let the tickets go below 1","Show the tickets in words under the field"]},{title:"A currency per record",text:"Each record shows its amount in its own currency and precision.",example:"currency",demo:{steps:[{say:"Thames Tea Rooms orders more. Type the new total, no symbol needed.",do:"click",target:'[data-id="cell-INV-3102"] input',pause:300},{say:"Thames Tea Rooms orders more. Type the new total, no symbol needed.",do:"type",text:"9200",pause:400},{say:"Leave the field: £9,200.00, in pounds with pence.",do:"click",target:'[data-id="cell-INV-3103"] input',pause:1800},{say:"Yen has no smaller unit. Type 980000.75 for Kyoto…",do:"type",text:"980000.75",pause:400},{say:"…and leave: the precision of the record rounds it to ¥980,001.",do:"click",target:'[data-id="cell-INV-3101"] input',pause:2600}]},suggestions:["Add an invoice in Swiss francs","Show whole amounts without cents"]},{title:"Limits and messages",text:"Check the number against your limits and the field shows why it is refused.",example:"validation",demo:{steps:[{say:"65 % breaks your limit, so there is no total. Lower it.",do:"click",target:'[data-id="cell-discount"] input',pause:300},{say:"65 % breaks your limit, so there is no total. Lower it.",do:"type",text:"15",pause:400},{say:"Leave the field: the message goes and the total appears.",do:"click",target:'[data-id="cell-quantity"] input',pause:2500}]},suggestions:["Allow discounts up to 75 %","Refuse more than 10 machines"]},{title:"Read only",text:"A read-only number hides its spin buttons and keeps its format.",example:"read-only",demo:{steps:[{say:"The warehouse system keeps the stock, so it is locked: no spin buttons.",do:"show",target:'[data-id="cell-stock"] input',pause:1800},{say:"Open a stock count: the buttons appear.",do:"click",target:'[data-id="cell-count"] button',pause:1200},{say:"Two sleeves were split open. Step the stock down twice.",do:"click",target:'[data-id="cell-stock"] [data-icon-name="ChevronDownSmall"]',pause:600},{say:"Two sleeves were split open. Step the stock down twice.",do:"click",target:'[data-id="cell-stock"] [data-icon-name="ChevronDownSmall"]',pause:1e3},{say:"Close the count: 1,838 stays, locked and in the user's format.",do:"click",target:'[data-id="cell-count"] button',pause:2400}]},suggestions:["Show who last counted the stock under the field"]},{title:"Units and prefixes",text:"Change the input the field draws to put a unit or a code beside the number.",example:"customise",demo:{highlights:[{target:'[data-id="cell-area"] .ms-TextField-suffix',label:"Your unit"}],steps:[{say:"Change the floor area.",do:"click",target:'[data-id="cell-area"] input',pause:300},{say:"Change the floor area.",do:"type",text:"120",pause:400},{say:"Leave the field: the unit stays and the monthly rent follows.",do:"click",target:'[data-id="cell-rent"] input',pause:2500}]},suggestions:["Put the currency code after the number","Make the input wider"]}]},se={group:"Fields",title:"Option set",lead:"A drop-down for one value from a fixed list, such as a stage or a status.",iconName:"Dropdown",imports:"import { OptionSet } from '@talxis/base-controls'",knowledge:["form","theming"],usedIn:["Account form","Store openings","Office move plan"],sections:[{title:"Pick one option",text:"List the options; the field hands back the number of the one the user picks.",example:"basics",suggestions:["Add a Same day option for $29","Start with no shipping method"],demo:{steps:[{say:"The customer needs the parcel tomorrow. Click Shipping.",do:"click",target:".ms-ComboBox-Input",pause:900},{say:"Type N: the field jumps to Next day.",do:"type",text:"N",pause:1e3},{say:"Enter picks it, and the delivery line follows: tomorrow, $19.",do:"press",text:"Enter",pause:2200},{say:"Too dear. Type P for Pick up in store, then Enter.",do:"click",target:".ms-ComboBox-Input",pause:300},{say:"Too dear. Type P for Pick up in store, then Enter.",do:"type",text:"P",pause:800},{say:"Ready in 2 hours, and free.",do:"press",text:"Enter",pause:2400}]}},{title:"Options in colour",text:"Give each option a colour and the field wears the colour of the chosen one.",example:"colours",suggestions:["Use softer colours","Add a Negotiation stage"],demo:{steps:[{say:"Litware signs for the 40 laptops. Open its stage.",do:"click",target:'[data-id="cell-litware"] .ms-ComboBox-Input',pause:1200},{say:"Pick Won: the field turns green.",do:"click",target:"text:Won",pause:1800},{say:"The Proseware pilot falls through.",do:"click",target:'[data-id="cell-proseware"] .ms-ComboBox-Input',pause:900},{say:"Pick Lost: red, at a glance.",do:"click",target:"text:Lost",pause:2400}]}},{title:"A required choice",text:"Hand back an error message and the field shows it until the user picks.",example:"validation",suggestions:["Refuse Changed my mind as a reason"],demo:{steps:[{say:"The return cannot go through without a reason.",do:"show",target:"text:Tell us why you are returning it.",pause:1600},{say:"Open the reasons and pick Wrong size: the message goes.",do:"click",target:".ms-ComboBox-Input",pause:900},{say:"Open the reasons and pick Wrong size: the message goes.",do:"click",target:"text:Wrong size",pause:2600}]}},{title:"Read only",text:"A locked field still shows the value in colour, but its list does not open.",example:"read-only",demo:{steps:[{say:"A paid invoice is locked: click the status, and no list opens.",do:"click",target:".ms-ComboBox-Input",pause:1400},{say:"The payment bounced. Unlock the invoice.",do:"click",target:".ms-Toggle button",pause:800},{say:"Now the list opens. Mark it Overdue: the field turns red.",do:"click",target:".ms-ComboBox-Input",pause:800},{say:"Now the list opens. Mark it Overdue: the field turns red.",do:"click",target:"text:Overdue",pause:1600},{say:"Lock it again: the red stays, the list does not open.",do:"click",target:".ms-Toggle button",pause:2200}]}},{title:"Icons beside options",text:"Wrap what the field draws to add an icon to the value and to each option.",example:"customise",suggestions:["Make Urgent options bold","Turn off Urgent for this ticket"],demo:{highlights:[{target:".talxis-combobox__prefix-buttons",label:"Icon of the value"}],steps:[{say:"The printer works again after a restart. Lower the priority.",do:"click",target:".ms-ComboBox-Input",pause:1600},{say:"Each option has your icon beside it. Pick Low.",do:"click",target:"text:Low",pause:900},{say:"The red warning before the value turns into a grey arrow.",do:"show",target:".talxis-combobox__prefix-buttons",pause:2200}]}}]},ie={group:"Fields",title:"Text",lead:"One field for names, notes, emails, phone numbers and links, each with the right button.",iconName:"TextField",imports:"import { TextField } from '@talxis/base-controls'",knowledge:["form","setup"],usedIn:["Account form"],sections:[{title:"Free text",text:"The field hands you the text when the user leaves it, and shows a hint while it is empty.",example:"basics",demo:{steps:[{say:"Rename the supplier.",do:"click",target:'[data-id="cell-company"] input',pause:300},{say:"Rename the supplier.",do:"type",text:"Northwind Traders",pause:400},{say:"Leave the field: the section title takes the new name.",do:"click",target:'[data-id="cell-trading-name"] input',pause:2e3},{say:"Fill in the empty one: its hint goes away.",do:"type",text:"Northwind Coffee Bar",pause:400},{say:"Fill in the empty one: its hint goes away.",do:"click",target:'[data-id="cell-company"] input',pause:2e3}]},suggestions:["Add a button that clears the field","Focus the field when the page opens"]},{title:"Long text",text:"Notes get a text area that keeps every line break.",example:"long-text",demo:{steps:[{say:"The driver reads the notes as a list, one line each.",do:"show",target:'[data-id="cell-slip"]',pause:1600},{say:"Rewrite them: each Enter starts a new instruction.",do:"click",target:'[data-id="cell-notes"] textarea',pause:300},{say:"Rewrite them: each Enter starts a new instruction.",do:"type",text:`Ring at the back.
Ask for Marek.
Fragile: glass inside.`,pause:600},{say:"Leave the field: the slip lists three lines, just as typed.",do:"click",target:'[data-id="cell-contact"] input',pause:2600}]},suggestions:["Make the text area taller"]},{title:"Email, phone and web",text:"Each type adds a button that writes the email, calls the number or opens the page.",example:"contact",demo:{highlights:[{target:'[data-id="cell-email"] [data-icon-name="Mail"]',label:"Mail button built in"}],steps:[{say:"Lena leaves Contoso Coffee. Clear her email.",do:"click",target:'[data-id="cell-email"] input',pause:300},{say:"Lena leaves Contoso Coffee. Clear her email.",do:"type",text:"",pause:300},{say:"With nothing to write to, the mail button turns off.",do:"click",target:'[data-id="cell-mobile"] input',pause:2e3},{say:"She joins Fourth Coffee. Type her new address.",do:"click",target:'[data-id="cell-email"] input',pause:300},{say:"She joins Fourth Coffee. Type her new address.",do:"type",text:"lena@fourthcoffee.com",pause:300},{say:"Leave the field: the mail button is back, ready to write to her.",do:"click",target:'[data-id="cell-mobile"] input',pause:2400}]},suggestions:["Hide the button on the phone field","Add a second email address"]},{title:"Validation messages",text:"Check the text your way and the field shows your message under it.",example:"validation",demo:{steps:[{say:"No domain, so your rule refuses it. Finish the address.",do:"click",target:'[data-id="cell-email"] input',pause:300},{say:"No domain, so your rule refuses it. Finish the address.",do:"type",text:"invoices@contoso.com",pause:400},{say:"Leave the field: your message goes away.",do:"click",target:'[data-id="cell-company"] input',pause:2500}]},suggestions:["Only accept addresses at contoso.com","Also refuse addresses at gmail.com"]},{title:"Read only, with copy",text:"A read-only field still lets the user copy its value.",example:"read-only",demo:{highlights:[{target:'[data-id="cell-account-number"] [data-icon-name="Copy"]',label:"Copy, even when locked"}],steps:[{say:"Finance needs the account number for a transfer, but the field is locked.",do:"show",target:'[data-id="cell-account-number"] input',pause:1800},{say:"The copy button stays: one click puts the number on the clipboard.",do:"hover",target:'[data-id="cell-account-number"] [data-icon-name="Copy"]',pause:2200}]},suggestions:["Make the field editable when a checkbox is ticked"]},{title:"A character counter",text:"Change the input the field draws: here a length limit and a live counter.",example:"customise",demo:{highlights:[{target:'[data-id="cell-message"] .ms-TextField-description',label:"Counts as you type"}],steps:[{say:"One text holds 160 characters. Write Lena a new message.",do:"click",target:'[data-id="cell-message"] textarea',pause:300},{say:"Your counter under the input follows every key.",do:"type",text:"Hi Lena, we added a free bag of our new Colombian roast to your order. See you Friday!",pause:2500}]},suggestions:["Turn the counter red near the limit","Add a label above the input with Fluent's `label` prop"]}]},le={group:"Fields",title:"Two options",lead:"A switch for a yes or no value, such as consent, a status or a flag.",iconName:"ToggleRight",imports:"import { TwoOptions } from '@talxis/base-controls'",knowledge:["form","theming","localization"],usedIn:["Account form"],sections:[{title:"A switch with your words",text:"Name both sides of the switch; each flip hands back true or false.",example:"basics",suggestions:["Turn every channel off with one button","Say Yes and No instead of On and Off"],demo:{steps:[{say:"Lena wants texts in place of app alerts. Flip Text messages on.",do:"click",target:'[data-id="cell-sms"] button',pause:1500},{say:"Flip App alerts off.",do:"click",target:'[data-id="cell-push"] button',pause:1200},{say:"Each flip hands back true or false, and the summary reads them.",do:"show",target:'[data-id="cell-reached-by"]',pause:2400}]}},{title:"Two options in colour",text:"Give the two options colours and the field becomes a coloured drop-down.",example:"colours",suggestions:["Make Closed grey"],demo:{steps:[{say:"A burst pipe shuts the Brighton store for the day.",do:"click",target:'[data-id="cell-harbour"] .ms-ComboBox-Input',pause:1e3},{say:"Pick Closed: the field turns red.",do:"click",target:"text:Closed",pause:1800},{say:"Cardiff opens again after its refit.",do:"click",target:'[data-id="cell-castle"] .ms-ComboBox-Input',pause:900},{say:"Pick Open: green. The day's picture at a glance.",do:"click",target:"text:Open",pause:2400}]}},{title:"Read only",text:"A locked switch shows its value, but the user cannot flip it.",example:"read-only",demo:{steps:[{say:"The bank checked Omar's identity, so the switch is locked. Try to flip it.",do:"click",target:'[data-id="cell-identity"] button',pause:1200},{say:"It stays on Verified: the user sees the value but cannot change it.",do:"show",target:'[data-id="cell-identity"] .ms-Toggle',pause:1800},{say:"His marketing consent is his own choice: that switch flips.",do:"click",target:'[data-id="cell-consent"] button',pause:2200}]}},{title:"Yes and No in your language",text:"A switch without labels says Yes or No, and a labels provider translates them.",example:"labels",suggestions:["Add a French tab with Oui and Non"],demo:{steps:[{say:"Switch to Czech.",do:"click",target:".ms-ComboBox-Input",pause:1e3},{say:"Switch to Czech.",do:"click",target:"text:Čeština",pause:1200},{say:"The switch now says Ano. Flip it: Ne.",do:"click",target:".ms-Toggle button",pause:2e3}]}}]},de=`import React from 'react'
import { css, Icon, mergeStyleSets } from '@fluentui/react'
import { Checklist, DatasetControl, IChecklistFieldMapping, IGrid, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const styles = mergeStyleSets({
    star: { fontSize: 18 },
    filledStar: { fontSize: 18, color: '#c19c00' },
    finished: { opacity: 0.5 },
})

//a star looks like nothing the default draws, so the check is replaced
const completed: React.ComponentProps<typeof Checklist.CompletionCell>['components'] = {
    checkbox: {
        onRenderCheck: props => <Icon iconName={props.checked ? 'FavoriteStarFill' : 'FavoriteStar'} className={css(props.className, props.checked ? styles.filledStar : styles.star)} />,
    },
}

const name: React.ComponentProps<typeof Checklist.NameCell>['components'] = {
    name: {
        onRender: props => <Checklist.Ui.NameCell.Box {...props} className={css(props.className, props.isCompleted && styles.finished)} />,
    },
}

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(colDefs => {
        for (const colDef of colDefs) {
            if (colDef.colId === FIELD_MAPPING.completed) {
                colDef.cellRendererParams = { ...colDef.cellRendererParams, components: completed }
            }
            if (colDef.colId === FIELD_MAPPING.name) {
                colDef.cellRendererParams = { ...colDef.cellRendererParams, components: name }
            }
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={onSetup} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,ce=`import dayjs from 'dayjs'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'The Left Hand of Darkness', completed: true, owner: 'Ursula K. Le Guin', duedate: inDays(-3), stackrank: '0|100000:' },
        { itemid: '2', name: 'Piranesi', completed: true, owner: 'Susanna Clarke', duedate: inDays(2), stackrank: '0|200000:' },
        { itemid: '3', name: 'The Remains of the Day', completed: false, owner: 'Kazuo Ishiguro', duedate: inDays(5), stackrank: '0|300000:' },
        { itemid: '4', name: 'Things Fall Apart', completed: false, owner: 'Chinua Achebe', duedate: inDays(9), stackrank: '0|400000:' },
        { itemid: '5', name: 'A Wizard of Earthsea', completed: false, owner: 'Ursula K. Le Guin', duedate: inDays(14), stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'loan' },
    columns: [
        { name: 'name', displayName: 'Book', dataType: DataTypes.SingleLineText, visualSizeFactor: 300 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Author', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
        { name: 'duedate', displayName: 'Due back', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
    ],
})
`,me=`import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, IGrid, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }
const ME = 'Leo Brandt'

const provider = createItemsProvider()

const addAssignToMe = (grid: IGrid) => {
    grid.cells.hooks.commands.add((result, { record, columnName }) => {
        if (columnName === 'owner' && grid.modules.find('checklist')?.isItem(record) && !record.getValue('owner')) {
            result.commands.push({
                key: 'assign',
                text: 'Assign to me',
                iconName: 'AddFriend',
                onExecute: () => grid.fields.get(record, 'owner').setValue(ME),
            })
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={addAssignToMe} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,ue=`import dayjs from 'dayjs'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Sign-in fails on Safari', completed: true, owner: 'Marta Kos', duedate: inDays(-2), stackrank: '0|100000:' },
        { itemid: '2', name: 'Totals round the wrong way', completed: false, owner: 'Leo Brandt', duedate: inDays(1), stackrank: '0|200000:' },
        { itemid: '3', name: 'Export drops the last row', completed: false, owner: null, duedate: inDays(2), stackrank: '0|300000:' },
        { itemid: '4', name: 'Dark mode hides the logo', completed: false, owner: null, duedate: inDays(4), stackrank: '0|400000:' },
        { itemid: '5', name: 'Search ignores accents', completed: false, owner: 'Sofia Reyes', duedate: inDays(6), stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'bugitem' },
    columns: [
        { name: 'name', displayName: 'Bug', dataType: DataTypes.SingleLineText, visualSizeFactor: 300 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
        { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
    ],
})
`,pe=`import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, IGrid, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const LOCKED_WHEN_DONE = [FIELD_MAPPING.name, 'owner', 'duedate']

const lockFinishedItems = (grid: IGrid) => {
    grid.modules.observe('editing', editing => editing.locks.hooks.cell.add((result, { record, columnName }) => {
        if (LOCKED_WHEN_DONE.includes(columnName) && grid.modules.find('checklist')?.isCompleted(record)) {
            result.isLocked = true
        }
    }))
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={lockFinishedItems} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,ye=`import dayjs from 'dayjs'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Reconcile the bank accounts', completed: true, owner: 'Marta Kos', duedate: inDays(-6), stackrank: '0|100000:' },
        { itemid: '2', name: 'Post the payroll journal', completed: true, owner: 'Leo Brandt', duedate: inDays(-4), stackrank: '0|200000:' },
        { itemid: '3', name: 'Accrue open invoices', completed: false, owner: 'Leo Brandt', duedate: inDays(1), stackrank: '0|300000:' },
        { itemid: '4', name: 'Count the stock', completed: false, owner: 'Marta Kos', duedate: inDays(3), stackrank: '0|400000:' },
        { itemid: '5', name: 'Send the board pack', completed: false, owner: 'Sofia Reyes', duedate: inDays(7), stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'closeitem' },
    columns: [
        { name: 'name', displayName: 'Task', dataType: DataTypes.SingleLineText, visualSizeFactor: 300 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
        { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
    ],
})
`,ge=`import React from 'react'
import { MessageBar, Stack } from '@fluentui/react'
import { Checklist, createEditingModule, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

//without auto-save, changes wait for Save in the ribbon
const modules = [createEditingModule()]

const GridExample = () => {
    const [saved, setSaved] = React.useState<string[]>([])

    React.useEffect(() => provider.addEventListener('onAfterRecordSaved', result => {
        const name = provider.getRecordsMap()[result.recordId]?.getValue('name')
        setSaved(names => [...names, name])
    }), [])

    return <Stack tokens={{ childrenGap: 8 }}>
        <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Checklist.Root fieldMapping={FIELD_MAPPING} modules={modules} />
            </DatasetControl.Body>
        </DatasetControl.Root>
        <MessageBar>Saved: {saved.length ? saved.join(', ') : 'nothing yet'}</MessageBar>
    </Stack>
}
`,he=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Book the van', completed: true, stackrank: '0|100000:' },
        { itemid: '2', name: 'Pack the kitchen', completed: false, stackrank: '0|200000:' },
        { itemid: '3', name: 'Redirect the post', completed: false, stackrank: '0|300000:' },
        { itemid: '4', name: 'Read the meters', completed: false, stackrank: '0|400000:' },
        { itemid: '5', name: 'Hand back the keys', completed: false, stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'moveitem' },
    columns: [
        { name: 'name', displayName: 'To do', dataType: DataTypes.SingleLineText, visualSizeFactor: 320 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    ],
})
`,ke=`import React from 'react'
import { Checklist, createAggregationModule, createEditingModule, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()
provider.aggregation.addAggregation({ columnName: 'estimate', alias: 'estimate_sum', aggregationFunction: 'sum' })

const modules = [createEditingModule({ enableAutoSave: true }), createAggregationModule()]

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} modules={modules} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,be=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Paint the walls', completed: true, owner: 'Marta Kos', estimate: 16, stackrank: '0|100000:' },
        { itemid: '2', name: 'Fit the counter', completed: true, owner: 'Leo Brandt', estimate: 8, stackrank: '0|200000:' },
        { itemid: '3', name: 'Install the coffee machine', completed: false, owner: 'Leo Brandt', estimate: 4, stackrank: '0|300000:' },
        { itemid: '4', name: 'Hang the menu boards', completed: false, owner: 'Sofia Reyes', estimate: 3, stackrank: '0|400000:' },
        { itemid: '5', name: 'Deep clean before opening', completed: false, owner: 'Marta Kos', estimate: 6, stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'fitoutitem' },
    columns: [
        { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText, visualSizeFactor: 280 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
        { name: 'estimate', displayName: 'Hours', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    ],
})
`,Se=`import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, LabelsProvider, sortChecklistProvider } from '@talxis/base-controls'
import { createStepsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createStepsProvider()

const LABELS = {
    'checklist.newItemPlaceholder': 'Add a step...',
    'checklist.markItemFinished': 'Mark the step as done',
    'checklist.deleteItem': 'Remove the step',
    'checklist.confirmDialog.deleteItem.text': 'Remove this step from the recipe?',
}

const GridExample = () => <LabelsProvider labels={LABELS}>
    <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
        <DatasetControl.Body>
            <Checklist.Root fieldMapping={FIELD_MAPPING} />
        </DatasetControl.Body>
    </DatasetControl.Root>
</LabelsProvider>
`,fe=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const createStepsProvider = () => new MemoryDataProvider({
    dataSource: [
        { stepid: '1', name: 'Grind 18 g of beans, fine', completed: true, stackrank: '0|100000:' },
        { stepid: '2', name: 'Tamp the grounds level', completed: true, stackrank: '0|200000:' },
        { stepid: '3', name: 'Pull the shot for 28 seconds', completed: false, stackrank: '0|300000:' },
        { stepid: '4', name: 'Steam 150 ml of milk', completed: false, stackrank: '0|400000:' },
        { stepid: '5', name: 'Pour and draw a heart', completed: false, stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'stepid', PrimaryNameAttribute: 'name', LogicalName: 'recipestep' },
    columns: [
        { name: 'name', displayName: 'Step', dataType: DataTypes.SingleLineText, visualSizeFactor: 320 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    ],
})
`,ve=`import React from 'react'
import { ProgressIndicator, Stack } from '@fluentui/react'
import { Checklist, DatasetControl, IChecklistFieldMapping, sortChecklistProvider, usePcfContext } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const GridExample = () => {
    const { formatting } = usePcfContext()
    const [progress, setProgress] = React.useState({ done: 0, total: 0 })

    React.useEffect(() => {
        const update = () => {
            const items = provider.getRecords()
            setProgress({ done: items.filter(item => item.getValue('completed') === '1').length, total: items.length })
        }
        const removers = [
            provider.addEventListener('onNewDataLoaded', update),
            provider.addEventListener('onAfterRecordSaved', update),
            provider.addEventListener('onAfterRecordsDeleted', update),
        ]
        update()
        return () => removers.forEach(remove => remove())
    }, [])

    return <Stack tokens={{ childrenGap: 8 }}>
        <ProgressIndicator label={\`\${formatting.formatInteger(progress.done)} of \${formatting.formatInteger(progress.total)} done\`} percentComplete={progress.total ? progress.done / progress.total : 0} />
        <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
            <DatasetControl.Body>
                <Checklist.Root fieldMapping={FIELD_MAPPING} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Stack>
}
`,Ce=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Sign the lease', completed: true, stackrank: '0|100000:' },
        { itemid: '2', name: 'Hire two baristas', completed: true, stackrank: '0|200000:' },
        { itemid: '3', name: 'Order the coffee machine', completed: false, stackrank: '0|300000:' },
        { itemid: '4', name: 'Pass the food hygiene check', completed: false, stackrank: '0|400000:' },
        { itemid: '5', name: 'Print the menus', completed: false, stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'openingitem' },
    columns: [
        { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText, visualSizeFactor: 320 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    ],
})
`,Te=`import React from 'react'
import dayjs from 'dayjs'
import { Checklist, DatasetControl, IChecklistFieldMapping, IGrid, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const tintOverdueDates = (grid: IGrid) => {
    grid.cells.hooks.theme.add((builder, { record, columnName }) => {
        const isCompleted = grid.modules.find('checklist')?.isCompleted(record)
        if (columnName === 'duedate' && !isCompleted && dayjs(record.getValue('duedate')).isBefore(dayjs(), 'day')) {
            builder.tint('#d13438')
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={tintOverdueDates} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,xe=`import dayjs from 'dayjs'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Send the welcome email', completed: true, owner: 'Hannah Berg', duedate: inDays(-9), stackrank: '0|100000:' },
        { itemid: '2', name: 'Set up the laptop', completed: false, owner: 'Kofi Mensah', duedate: inDays(-3), stackrank: '0|200000:' },
        { itemid: '3', name: 'Order the door badge', completed: false, owner: 'Hannah Berg', duedate: inDays(-1), stackrank: '0|300000:' },
        { itemid: '4', name: 'Book the team lunch', completed: false, owner: 'Luis Ortega', duedate: inDays(4), stackrank: '0|400000:' },
        { itemid: '5', name: 'Pick a buddy', completed: false, owner: 'Luis Ortega', duedate: inDays(6), stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'onboardingitem' },
    columns: [
        { name: 'name', displayName: 'Step', dataType: DataTypes.SingleLineText, visualSizeFactor: 300 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
        { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
    ],
})
`,we=`import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, sortChecklistProvider } from '@talxis/base-controls'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'completed' }

const provider = createItemsProvider()

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} modules={[]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,De=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: [
        { itemid: '1', name: 'Fire exits clear', completed: true, stackrank: '0|100000:' },
        { itemid: '2', name: 'Extinguishers in date', completed: true, stackrank: '0|200000:' },
        { itemid: '3', name: 'Alarm tested on Monday', completed: true, stackrank: '0|300000:' },
        { itemid: '4', name: 'First aid kit restocked', completed: false, stackrank: '0|400000:' },
        { itemid: '5', name: 'Evacuation map in every room', completed: false, stackrank: '0|500000:' },
    ],
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'safetycheck' },
    columns: [
        { name: 'name', displayName: 'Check', dataType: DataTypes.SingleLineText, visualSizeFactor: 320 },
        { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
        { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    ],
})
`,_e=`import React from 'react'
import { DocumentCard, DocumentCardDetails, IPersonaStyleProps, IPersonaStyles, mergeStyleSets, Persona, PersonaSize, Stack, Text } from '@fluentui/react'
import { DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

const styles = mergeStyleSets({
    cards: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 280px), 1fr))',
        gap: 16,
        padding: '12px 4px',
    },
    card: {
        minWidth: 0,
        maxWidth: 'none',
    },
})

const getPersonaStyles = ({ theme }: IPersonaStyleProps): Partial<IPersonaStyles> => ({
    secondaryText: { color: theme.semanticColors.bodyText },
})

const EmployeeCards = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    return <div className={styles.cards}>
        {provider.getRecords().map(employee => <DocumentCard key={employee.getRecordId()} className={styles.card}>
            <DocumentCardDetails>
                <Stack tokens={{ childrenGap: 12, padding: 16 }}>
                    <Persona text={employee.getFormattedValue('name') ?? ''} secondaryText={employee.getFormattedValue('role') ?? ''} size={PersonaSize.size48} styles={getPersonaStyles} />
                    <Text>{employee.getFormattedValue('department')}, {employee.getFormattedValue('location')}, {employee.getFormattedValue('holiday')} days off left</Text>
                </Stack>
            </DocumentCardDetails>
        </DocumentCard>)}
    </div>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createEmployeesProvider(6) })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <DatasetControl.EmptyState>
            <EmployeeCards />
        </DatasetControl.EmptyState>
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,Re=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const EMPLOYEE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { OptionSet: [
        { Value: 1, Label: 'Sales', Color: '#0078d4' },
        { Value: 2, Label: 'Engineering', Color: '#8764b8' },
        { Value: 3, Label: 'Support', Color: '#038387' },
        { Value: 4, Label: 'Finance', Color: '#c19c00' },
    ] } },
    { name: 'location', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'holiday', displayName: 'Holiday left (days)', dataType: DataTypes.WholeNone, visualSizeFactor: 150 },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 210 },
]

export const EMPLOYEES = [
    { employeeid: 'e1', name: 'Anna Novak', role: 'Account manager', department: 1, location: 'Prague', holiday: 12, email: 'anna.novak@contoso.example' },
    { employeeid: 'e2', name: 'Ben Carter', role: 'Account manager', department: 1, location: 'London', holiday: 4, email: 'ben.carter@contoso.example' },
    { employeeid: 'e3', name: 'Chloé Martin', role: 'Frontend developer', department: 2, location: 'Paris', holiday: 18, email: 'chloe.martin@contoso.example' },
    { employeeid: 'e4', name: 'David Kim', role: 'Backend developer', department: 2, location: 'Prague', holiday: 9, email: 'david.kim@contoso.example' },
    { employeeid: 'e5', name: 'Eva Svobodová', role: 'Engineering manager', department: 2, location: 'Brno', holiday: 21, email: 'eva.svobodova@contoso.example' },
    { employeeid: 'e6', name: 'Farid Haddad', role: 'Support specialist', department: 3, location: 'London', holiday: 7, email: 'farid.haddad@contoso.example' },
    { employeeid: 'e7', name: 'Greta Lund', role: 'Support lead', department: 3, location: 'Stockholm', holiday: 15, email: 'greta.lund@contoso.example' },
    { employeeid: 'e8', name: 'Hugo Weber', role: 'Controller', department: 4, location: 'Vienna', holiday: 11, email: 'hugo.weber@contoso.example' },
    { employeeid: 'e9', name: 'Ines Costa', role: 'Accountant', department: 4, location: 'Lisbon', holiday: 3, email: 'ines.costa@contoso.example' },
]

export const createEmployeesProvider = (pageSize?: number) => new MemoryDataProvider({
    dataSource: EMPLOYEES,
    metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee', QuickFindColumns: ['name', 'role', 'location'] },
    columns: EMPLOYEE_COLUMNS,
    pageSize,
})
`,Ie=`import React from 'react'
import {
    Grid, DatasetControl, IDatasetControlViewsStore, MenuButton,
} from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { createTicketsProvider, HIGH, RESOLVED } from './tickets'

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => [{ id: 'open', name: 'Open tickets', default: true }, { id: 'urgent', name: 'High priority' }],
    getView: async (viewId, provider) => {
        const condition = viewId === 'open'
            ? { attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(RESOLVED) }
            : { attributeName: 'priority', conditionOperator: Operators.Equal.Value, value: String(HIGH) }
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [condition] })
        return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'status' }, { name: 'assignee' }, { name: 'priority', isHidden: true }] }
    },
})

const GridExample = () => <DatasetControl.Root onLoad={loadTickets}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher components={{
                onRender: props => <MenuButton {...props} iconName='Headset' />,
            }} />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind components={{
                onRenderTextField: props => <DatasetControl.Ui.QuickFind.TextField {...props} placeholder='Ticket or customer' />,
            }} />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors components={{
            overlays: {
                emptyState: {
                    onRenderText: props => <DatasetControl.Ui.EmptyState.Text {...props} text='No tickets match. Try a customer, such as Contoso.' />,
                },
            },
        }} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Ne=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const HIGH = 1
export const RESOLVED = 4

export const TICKET_COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Ticket', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 280 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 170, metadata: { OptionSet: [
        { Value: 1, Label: 'New', Color: '#0078d4' },
        { Value: 2, Label: 'In progress', Color: '#c19c00' },
        { Value: 3, Label: 'Waiting on customer', Color: '#8764b8' },
        { Value: 4, Label: 'Resolved', Color: '#107c10' },
    ] } },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'High', Color: '#d13438' },
        { Value: 2, Label: 'Normal', Color: '#605e5c' },
        { Value: 3, Label: 'Low', Color: '#8a8886' },
    ] } },
    { name: 'opened', displayName: 'Opened', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'assignee', displayName: 'Assigned to', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

export const TICKETS = [
    { ticketid: 't1', title: 'Cannot sign in after password reset', customer: 'Contoso', status: 1, priority: 1, opened: '2026-12-02', assignee: 'Anna Novak' },
    { ticketid: 't2', title: 'Invoice shows the wrong VAT rate', customer: 'Fabrikam', status: 2, priority: 1, opened: '2026-12-01', assignee: 'Ben Carter' },
    { ticketid: 't3', title: 'Export to Excel times out', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-30', assignee: 'Chloé Martin' },
    { ticketid: 't4', title: 'Add a second delivery address', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-28', assignee: 'Anna Novak' },
    { ticketid: 't5', title: 'Mobile app crashes on start', customer: 'Tailspin Toys', status: 1, priority: 1, opened: '2026-11-27', assignee: 'David Kim' },
    { ticketid: 't6', title: 'Reports load slowly on Mondays', customer: 'Woodgrove Bank', status: 4, priority: 2, opened: '2026-11-25', assignee: 'Ben Carter' },
    { ticketid: 't7', title: 'Change the company logo', customer: 'Proseware', status: 4, priority: 3, opened: '2026-11-24', assignee: 'Chloé Martin' },
    { ticketid: 't8', title: 'Two-factor codes arrive late', customer: 'Contoso', status: 2, priority: 1, opened: '2026-11-22', assignee: 'David Kim' },
    { ticketid: 't9', title: 'Missing translations in the Czech version', customer: 'Alpine Ski House', status: 3, priority: 2, opened: '2026-11-20', assignee: 'Anna Novak' },
    { ticketid: 't10', title: 'Duplicate order confirmation emails', customer: 'Wide World Importers', status: 1, priority: 2, opened: '2026-11-19', assignee: 'Ben Carter' },
    { ticketid: 't11', title: 'Price list import skips the last row', customer: 'Fabrikam', status: 4, priority: 2, opened: '2026-11-17', assignee: 'Chloé Martin' },
    { ticketid: 't12', title: 'Calendar shows the wrong time zone', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-15', assignee: 'David Kim' },
    { ticketid: 't13', title: 'Request a training session', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-12', assignee: 'Anna Novak' },
    { ticketid: 't14', title: 'Payment page returns an error', customer: 'Tailspin Toys', status: 4, priority: 1, opened: '2026-11-10', assignee: 'Ben Carter' },
    { ticketid: 't15', title: 'Archive old projects', customer: 'Woodgrove Bank', status: 1, priority: 3, opened: '2026-11-08', assignee: 'Chloé Martin' },
    { ticketid: 't16', title: 'Search ignores accented letters', customer: 'Proseware', status: 2, priority: 2, opened: '2026-11-05', assignee: 'David Kim' },
    { ticketid: 't17', title: 'Single sign-on with Entra ID', customer: 'Alpine Ski House', status: 3, priority: 1, opened: '2026-11-03', assignee: 'Anna Novak' },
    { ticketid: 't18', title: 'Dashboard totals do not match', customer: 'Wide World Importers', status: 4, priority: 1, opened: '2026-11-01', assignee: 'Ben Carter' },
]

export const createTicketsProvider = (pageSize?: number) => {
    const provider = new MemoryDataProvider({
        dataSource: TICKETS,
        metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket', QuickFindColumns: ['title', 'customer'] },
        columns: TICKET_COLUMNS,
        pageSize,
    })
    //what views and Edit columns may pick from
    provider.hooks.availableColumns.add(columns => columns.push(...TICKET_COLUMNS))
    return provider
}
`,Ee=`import React from 'react'
import { Grid, DatasetControl, IDatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { createStoresProvider } from './stores'

const loadStores = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createStoresProvider(),
    getViews: async () => [{ id: 'all', name: 'All shops', default: true }, { id: 'sunday', name: 'Open on Sunday' }],
    getView: async (viewId, provider) => {
        provider.setFiltering(viewId === 'sunday' ? { filterOperator: Type.And.Value, conditions: [{ attributeName: 'sunday', conditionOperator: Operators.Equal.Value, value: '1' }] } : null)
        return { columns: [{ name: 'name' }, { name: 'city' }, { name: 'manager' }, { name: 'seats' }, { name: 'sunday' }] }
    },
})

const summarise = (control: IDatasetControl) => {
    const stores = control.provider.getRecords()
    const seats = stores.reduce((sum, store) => sum + Number(store.getValue('seats')), 0)
    control.notifications.add({ id: 'summary', level: 'INFO', text: \`\${control.getView()?.name}: \${stores.length} shops, \${seats} seats.\`, onDismiss: () => control.notifications.remove('summary') })
}

const onSetup = (control: IDatasetControl) => control.viewSwitcher.hooks.commands.add(commands => {
    commands.push({ key: 'summary', text: 'Summarise this view', iconName: 'BarChartVertical', onExecute: () => summarise(control) })
})

const GridExample = () => <DatasetControl.Root onLoad={loadStores} onSetup={onSetup}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Pe=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const STORE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 190 },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 90 },
    { name: 'sunday', displayName: 'Open on Sunday', dataType: DataTypes.TwoOptions, visualSizeFactor: 140, metadata: { OptionSet: [
        { Value: 0, Label: 'Closed', Color: '#8a8886' },
        { Value: 1, Label: 'Open', Color: '#107c10' },
    ] } },
    { name: 'delivery', displayName: 'Delivery', dataType: DataTypes.TwoOptions, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
]

export const STORES = [
    { storeid: 'st1', name: 'Old Town Roastery', city: 'Prague', manager: 'Anna Novak', seats: 42, sunday: true, delivery: true },
    { storeid: 'st2', name: 'Riverside Kiosk', city: 'Vienna', manager: 'Hugo Weber', seats: 8, sunday: false, delivery: false },
    { storeid: 'st3', name: 'Central Station', city: 'Berlin', manager: 'Lena Fischer', seats: 30, sunday: true, delivery: true },
    { storeid: 'st4', name: 'Harbour Front', city: 'Hamburg', manager: 'Jonas Becker', seats: 55, sunday: true, delivery: false },
    { storeid: 'st5', name: 'University Corner', city: 'Brno', manager: 'Eva Svobodová', seats: 24, sunday: false, delivery: true },
    { storeid: 'st6', name: 'Airport Gate B', city: 'Munich', manager: 'Paul Wagner', seats: 16, sunday: true, delivery: false },
]

export const createStoresProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: STORE_COLUMNS,
    })
    //what views may pick from
    provider.hooks.availableColumns.add(columns => columns.push(...STORE_COLUMNS))
    return provider
}
`,Le=`import React from 'react'
import { DocumentCard, DocumentCardDetails, DocumentCardTitle, ITheme, mergeStyleSets, Stack, Text } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore, useDataProvider, useDatasetControl, useDataProviderEvents, useEventEmitter, usePcfContext, useTheme } from '@talxis/base-controls'
import { IDataProvider, IDataProviderEventListeners, IRecord } from '@talxis/base-controls/data'
import { createTicketsProvider, TICKET_COLUMNS } from './tickets'

interface ITicketViewData {
    layout: 'board' | 'grid'
}

const VIEWS: IDatasetControlView[] = [
    { id: 'board', name: 'Board by status' },
    { id: 'all', name: 'All tickets' },
]

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition<ITicketViewData>> => {
    if (viewId === 'board') {
        provider.setSorting([{ name: 'priority', sortDirection: 0 }])
        const columns = TICKET_COLUMNS.map(column => column.name === 'status' ? { name: 'status', grouping: { isGrouped: true } } : { name: column.name })
        return { columns, data: { layout: 'board' } }
    }
    return { columns: TICKET_COLUMNS.map(column => ({ name: column.name })), data: { layout: 'grid' } }
}

const loadTickets = async (): Promise<IDatasetControlViewsStore<ITicketViewData>> => ({
    provider: createTicketsProvider(),
    getViews: async () => VIEWS,
    getView,
})

const getStyles = (theme: ITheme) => mergeStyleSets({
    board: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: 12,
        padding: '12px 0',
    },
    lane: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8,
        padding: 8,
        borderRadius: 4,
        background: theme.palette.neutralLighter,
    },
    card: {
        minWidth: 0,
        maxWidth: 'none',
    },
})

const PRIORITIES = TICKET_COLUMNS.find(column => column.name === 'priority')!.metadata!.OptionSet!

const TicketCard = (props: { ticket: IRecord, className: string }) => {
    const priority = PRIORITIES.find(option => option.Value === Number(props.ticket.getValue('priority')))
    return <DocumentCard className={props.className}>
        <DocumentCardDetails>
            <DocumentCardTitle title={props.ticket.getFormattedValue('title') ?? ''} shouldTruncate />
            <Stack tokens={{ childrenGap: 8, padding: '0 16px 12px' }} horizontalAlign='start'>
                <Text variant='small'>{props.ticket.getFormattedValue('customer')}, {props.ticket.getFormattedValue('assignee')}</Text>
                {priority && <Grid.Ui.ValueRenderer.OptionSet options={[{ label: priority.Label, value: priority.Value, color: priority.Color }]} />}
            </Stack>
        </DocumentCardDetails>
    </DocumentCard>
}

//a lane's tickets come from its group's own provider, loaded once the lane shows
const Lane = (props: { group: IRecord, styles: ReturnType<typeof getStyles> }) => {
    const provider = useDataProvider()
    const { formatting } = usePcfContext()
    const lane = React.useMemo(() => provider.createGroupedRecordDataProvider(props.group), [provider, props.group])
    const [tickets, setTickets] = React.useState(() => lane.getRecords())
    useEventEmitter<IDataProviderEventListeners>(lane, 'onNewDataLoaded', () => setTickets(lane.getRecords()))
    React.useEffect(() => {
        if (!lane.isFirstLoadRequested()) {
            lane.refresh()
        }
    }, [lane])
    const count = formatting.formatInteger(Number(props.group.getValue('status_count')))
    return <div className={props.styles.lane}>
        <Text variant='mediumPlus'>{props.group.getFormattedValue('status_group')} ({count})</Text>
        {tickets.map(ticket => <TicketCard key={ticket.getRecordId()} ticket={ticket} className={props.styles.card} />)}
    </div>
}

const Board = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const theme = useTheme()
    const styles = React.useMemo(() => getStyles(theme), [theme])
    return <div className={styles.board}>
        {provider.getRecords().map(group => <Lane key={group.getRecordId()} group={group} styles={styles} />)}
    </div>
}

const Tickets = () => {
    const layout = useDatasetControl<ITicketViewData>().getView()?.data?.layout
    if (layout === 'board') {
        return <DatasetControl.EmptyState>
            <Board />
        </DatasetControl.EmptyState>
    }
    return <Grid.ClientSide enableOptionSetColors />
}

const GridExample = () => <DatasetControl.Root onLoad={loadTickets}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Tickets />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Me=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const HIGH = 1
export const RESOLVED = 4

export const TICKET_COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Ticket', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 280 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 170, metadata: { OptionSet: [
        { Value: 1, Label: 'New', Color: '#0078d4' },
        { Value: 2, Label: 'In progress', Color: '#c19c00' },
        { Value: 3, Label: 'Waiting on customer', Color: '#8764b8' },
        { Value: 4, Label: 'Resolved', Color: '#107c10' },
    ] } },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'High', Color: '#d13438' },
        { Value: 2, Label: 'Normal', Color: '#605e5c' },
        { Value: 3, Label: 'Low', Color: '#8a8886' },
    ] } },
    { name: 'opened', displayName: 'Opened', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'assignee', displayName: 'Assigned to', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

export const TICKETS = [
    { ticketid: 't1', title: 'Cannot sign in after password reset', customer: 'Contoso', status: 1, priority: 1, opened: '2026-12-02', assignee: 'Anna Novak' },
    { ticketid: 't2', title: 'Invoice shows the wrong VAT rate', customer: 'Fabrikam', status: 2, priority: 1, opened: '2026-12-01', assignee: 'Ben Carter' },
    { ticketid: 't3', title: 'Export to Excel times out', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-30', assignee: 'Chloé Martin' },
    { ticketid: 't4', title: 'Add a second delivery address', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-28', assignee: 'Anna Novak' },
    { ticketid: 't5', title: 'Mobile app crashes on start', customer: 'Tailspin Toys', status: 1, priority: 1, opened: '2026-11-27', assignee: 'David Kim' },
    { ticketid: 't6', title: 'Reports load slowly on Mondays', customer: 'Woodgrove Bank', status: 4, priority: 2, opened: '2026-11-25', assignee: 'Ben Carter' },
    { ticketid: 't7', title: 'Change the company logo', customer: 'Proseware', status: 4, priority: 3, opened: '2026-11-24', assignee: 'Chloé Martin' },
    { ticketid: 't8', title: 'Two-factor codes arrive late', customer: 'Contoso', status: 2, priority: 1, opened: '2026-11-22', assignee: 'David Kim' },
    { ticketid: 't9', title: 'Missing translations in the Czech version', customer: 'Alpine Ski House', status: 3, priority: 2, opened: '2026-11-20', assignee: 'Anna Novak' },
    { ticketid: 't10', title: 'Duplicate order confirmation emails', customer: 'Wide World Importers', status: 1, priority: 2, opened: '2026-11-19', assignee: 'Ben Carter' },
    { ticketid: 't11', title: 'Price list import skips the last row', customer: 'Fabrikam', status: 4, priority: 2, opened: '2026-11-17', assignee: 'Chloé Martin' },
    { ticketid: 't12', title: 'Calendar shows the wrong time zone', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-15', assignee: 'David Kim' },
    { ticketid: 't13', title: 'Request a training session', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-12', assignee: 'Anna Novak' },
    { ticketid: 't14', title: 'Payment page returns an error', customer: 'Tailspin Toys', status: 4, priority: 1, opened: '2026-11-10', assignee: 'Ben Carter' },
    { ticketid: 't15', title: 'Archive old projects', customer: 'Woodgrove Bank', status: 1, priority: 3, opened: '2026-11-08', assignee: 'Chloé Martin' },
    { ticketid: 't16', title: 'Search ignores accented letters', customer: 'Proseware', status: 2, priority: 2, opened: '2026-11-05', assignee: 'David Kim' },
    { ticketid: 't17', title: 'Single sign-on with Entra ID', customer: 'Alpine Ski House', status: 3, priority: 1, opened: '2026-11-03', assignee: 'Anna Novak' },
    { ticketid: 't18', title: 'Dashboard totals do not match', customer: 'Wide World Importers', status: 4, priority: 1, opened: '2026-11-01', assignee: 'Ben Carter' },
]

export const createTicketsProvider = (pageSize?: number) => {
    const provider = new MemoryDataProvider({
        dataSource: TICKETS,
        metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket', QuickFindColumns: ['title', 'customer'] },
        columns: TICKET_COLUMNS,
        pageSize,
    })
    //what views and Edit columns may pick from
    provider.hooks.availableColumns.add(columns => columns.push(...TICKET_COLUMNS))
    return provider
}
`,Fe=`import React from 'react'
import { mergeStyleSets, Slider } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControlViewsStore, useDataProvider } from '@talxis/base-controls'
import { IDataProvider } from '@talxis/base-controls/data'
import { createTicketsProvider } from './tickets'
import { getView, VIEWS } from './views'

const styles = mergeStyleSets({
    frame: {
        maxWidth: '100%',
    },
})

const downloadCsv = (provider: IDataProvider) => {
    const columns = provider.getColumns().filter(column => !column.isHidden)
    const lines = [
        columns.map(column => column.displayName).join(','),
        ...provider.getRecords().map(record => columns.map(column => \`"\${(record.getFormattedValue(column.name) ?? '').replace(/"/g, '""')}"\`).join(',')),
    ]
    const link = document.createElement('a')
    link.href = URL.createObjectURL(new Blob([lines.join('\\n')], { type: 'text/csv' }))
    link.download = 'tickets.csv'
    link.click()
}

const ExportButton = () => {
    const provider = useDataProvider()
    return <DatasetControl.Ui.Header.Button text='Export' iconName='Download' onClick={() => downloadCsv(provider)} />
}

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(10),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => {
    const [width, setWidth] = React.useState(420)
    return <>
        <Slider label='Width of the list in pixels' min={300} max={1200} step={20} value={width} onChange={setWidth} showValue />
        <div className={styles.frame} style={{ width }}>
            <DatasetControl.Root onLoad={loadTickets}>
                <DatasetControl.Header>
                    <DatasetControl.Header.Start>
                        <DatasetControl.ViewSwitcher />
                    </DatasetControl.Header.Start>
                    <DatasetControl.Header.End>
                        <DatasetControl.Ribbon />
                        <ExportButton />
                        <DatasetControl.EditColumns />
                        <DatasetControl.QuickFind />
                    </DatasetControl.Header.End>
                </DatasetControl.Header>
                <DatasetControl.Body>
                    <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
                </DatasetControl.Body>
                <DatasetControl.Footer>
                    <DatasetControl.Footer.Start>
                        <DatasetControl.PageSizeSwitcher pageSizes={[10, 25]} />
                    </DatasetControl.Footer.Start>
                    <DatasetControl.Footer.End>
                        <DatasetControl.Pagination />
                    </DatasetControl.Footer.End>
                </DatasetControl.Footer>
            </DatasetControl.Root>
        </div>
    </>
}
`,Ae=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const HIGH = 1
export const RESOLVED = 4

export const TICKET_COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Ticket', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 280 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 170, metadata: { OptionSet: [
        { Value: 1, Label: 'New', Color: '#0078d4' },
        { Value: 2, Label: 'In progress', Color: '#c19c00' },
        { Value: 3, Label: 'Waiting on customer', Color: '#8764b8' },
        { Value: 4, Label: 'Resolved', Color: '#107c10' },
    ] } },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'High', Color: '#d13438' },
        { Value: 2, Label: 'Normal', Color: '#605e5c' },
        { Value: 3, Label: 'Low', Color: '#8a8886' },
    ] } },
    { name: 'opened', displayName: 'Opened', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'assignee', displayName: 'Assigned to', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

export const TICKETS = [
    { ticketid: 't1', title: 'Cannot sign in after password reset', customer: 'Contoso', status: 1, priority: 1, opened: '2026-12-02', assignee: 'Anna Novak' },
    { ticketid: 't2', title: 'Invoice shows the wrong VAT rate', customer: 'Fabrikam', status: 2, priority: 1, opened: '2026-12-01', assignee: 'Ben Carter' },
    { ticketid: 't3', title: 'Export to Excel times out', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-30', assignee: 'Chloé Martin' },
    { ticketid: 't4', title: 'Add a second delivery address', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-28', assignee: 'Anna Novak' },
    { ticketid: 't5', title: 'Mobile app crashes on start', customer: 'Tailspin Toys', status: 1, priority: 1, opened: '2026-11-27', assignee: 'David Kim' },
    { ticketid: 't6', title: 'Reports load slowly on Mondays', customer: 'Woodgrove Bank', status: 4, priority: 2, opened: '2026-11-25', assignee: 'Ben Carter' },
    { ticketid: 't7', title: 'Change the company logo', customer: 'Proseware', status: 4, priority: 3, opened: '2026-11-24', assignee: 'Chloé Martin' },
    { ticketid: 't8', title: 'Two-factor codes arrive late', customer: 'Contoso', status: 2, priority: 1, opened: '2026-11-22', assignee: 'David Kim' },
    { ticketid: 't9', title: 'Missing translations in the Czech version', customer: 'Alpine Ski House', status: 3, priority: 2, opened: '2026-11-20', assignee: 'Anna Novak' },
    { ticketid: 't10', title: 'Duplicate order confirmation emails', customer: 'Wide World Importers', status: 1, priority: 2, opened: '2026-11-19', assignee: 'Ben Carter' },
    { ticketid: 't11', title: 'Price list import skips the last row', customer: 'Fabrikam', status: 4, priority: 2, opened: '2026-11-17', assignee: 'Chloé Martin' },
    { ticketid: 't12', title: 'Calendar shows the wrong time zone', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-15', assignee: 'David Kim' },
    { ticketid: 't13', title: 'Request a training session', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-12', assignee: 'Anna Novak' },
    { ticketid: 't14', title: 'Payment page returns an error', customer: 'Tailspin Toys', status: 4, priority: 1, opened: '2026-11-10', assignee: 'Ben Carter' },
    { ticketid: 't15', title: 'Archive old projects', customer: 'Woodgrove Bank', status: 1, priority: 3, opened: '2026-11-08', assignee: 'Chloé Martin' },
    { ticketid: 't16', title: 'Search ignores accented letters', customer: 'Proseware', status: 2, priority: 2, opened: '2026-11-05', assignee: 'David Kim' },
    { ticketid: 't17', title: 'Single sign-on with Entra ID', customer: 'Alpine Ski House', status: 3, priority: 1, opened: '2026-11-03', assignee: 'Anna Novak' },
    { ticketid: 't18', title: 'Dashboard totals do not match', customer: 'Wide World Importers', status: 4, priority: 1, opened: '2026-11-01', assignee: 'Ben Carter' },
]

export const createTicketsProvider = (pageSize?: number) => {
    const provider = new MemoryDataProvider({
        dataSource: TICKETS,
        metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket', QuickFindColumns: ['title', 'customer'] },
        columns: TICKET_COLUMNS,
        pageSize,
    })
    //what views and Edit columns may pick from
    provider.hooks.availableColumns.add(columns => columns.push(...TICKET_COLUMNS))
    return provider
}
`,Oe=`import { IDatasetControlView, IDatasetControlViewDefinition } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { HIGH, RESOLVED } from './tickets'

export const VIEWS: IDatasetControlView[] = [
    { id: 'open', name: 'Open tickets' },
    { id: 'urgent', name: 'High priority' },
    { id: 'resolved', name: 'Resolved' },
]

//a column the view filters by must be in it, even hidden
export const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'urgent') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'priority', conditionOperator: Operators.Equal.Value, value: String(HIGH) }] })
        return { columns: [{ name: 'title' }, { name: 'status' }, { name: 'opened' }, { name: 'assignee' }, { name: 'priority', isHidden: true }] }
    }
    if (viewId === 'resolved') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(RESOLVED) }] })
        return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'opened' }, { name: 'status', isHidden: true }] }
    }
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(RESOLVED) }] })
    return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'status' }, { name: 'priority' }, { name: 'assignee' }] }
}
`,Ge=`import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { createStoresProvider } from './stores'
import { getView, VIEWS } from './views'

//stands in for your server
let defaultViewId = 'sunday'

const loadStores = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createStoresProvider(),
    getViews: async () => VIEWS.map(view => ({ ...view, default: view.id === defaultViewId })),
    getView,
    setDefaultView: async viewId => {
        defaultViewId = viewId
    },
})

const GridExample = () => {
    const [opened, setOpened] = React.useState(1)
    return <>
        <DefaultButton iconProps={{ iconName: 'OpenPane' }} text='Open the list again' onClick={() => setOpened(opened + 1)} />
        <DatasetControl.Root key={opened} onLoad={loadStores}>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <DatasetControl.ViewSwitcher enableSetDefault />
                </DatasetControl.Header.Start>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </>
}
`,Ve=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const STORE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 190 },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 90 },
    { name: 'sunday', displayName: 'Open on Sunday', dataType: DataTypes.TwoOptions, visualSizeFactor: 140, metadata: { OptionSet: [
        { Value: 0, Label: 'Closed', Color: '#8a8886' },
        { Value: 1, Label: 'Open', Color: '#107c10' },
    ] } },
    { name: 'delivery', displayName: 'Delivery', dataType: DataTypes.TwoOptions, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
]

export const STORES = [
    { storeid: 'st1', name: 'Old Town Roastery', city: 'Prague', manager: 'Anna Novak', seats: 42, sunday: true, delivery: true },
    { storeid: 'st2', name: 'Riverside Kiosk', city: 'Vienna', manager: 'Hugo Weber', seats: 8, sunday: false, delivery: false },
    { storeid: 'st3', name: 'Central Station', city: 'Berlin', manager: 'Lena Fischer', seats: 30, sunday: true, delivery: true },
    { storeid: 'st4', name: 'Harbour Front', city: 'Hamburg', manager: 'Jonas Becker', seats: 55, sunday: true, delivery: false },
    { storeid: 'st5', name: 'University Corner', city: 'Brno', manager: 'Eva Svobodová', seats: 24, sunday: false, delivery: true },
    { storeid: 'st6', name: 'Airport Gate B', city: 'Munich', manager: 'Paul Wagner', seats: 16, sunday: true, delivery: false },
]

export const createStoresProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: STORE_COLUMNS,
    })
    //what views and Edit columns may pick from
    provider.hooks.availableColumns.add(columns => columns.push(...STORE_COLUMNS))
    return provider
}
`,Be=`import { IDatasetControlView, IDatasetControlViewDefinition } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'

export const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All shops' },
    { id: 'sunday', name: 'Open on Sunday' },
    { id: 'delivery', name: 'With delivery' },
]

const onlyWhere = (provider: IDataProvider, columnName: string) => provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: columnName, conditionOperator: Operators.Equal.Value, value: '1' }] })

export const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'sunday') {
        onlyWhere(provider, 'sunday')
        return { columns: [{ name: 'name' }, { name: 'city' }, { name: 'manager' }, { name: 'sunday' }] }
    }
    if (viewId === 'delivery') {
        onlyWhere(provider, 'delivery')
        return { columns: [{ name: 'name' }, { name: 'city' }, { name: 'seats' }, { name: 'delivery' }] }
    }
    provider.setFiltering(null)
    return { columns: [{ name: 'name' }, { name: 'city' }, { name: 'manager' }, { name: 'seats' }, { name: 'sunday' }, { name: 'delivery' }] }
}
`,Ue=`import React from 'react'
import { Grid, createLocalStorageUserQueriesModule, DatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { createTicketsProvider } from './tickets'
import { getView, VIEWS } from './views'

const userViews = createLocalStorageUserQueriesModule({ storageKey: 'guide.tickets.myViews' })

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => <DatasetControl.Root onLoad={loadTickets} modules={[userViews]}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher>
                <DatasetControl.UserQueries.Root />
            </DatasetControl.ViewSwitcher>
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.EditColumns />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
`,He=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const HIGH = 1
export const RESOLVED = 4

export const TICKET_COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Ticket', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 280 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 170, metadata: { OptionSet: [
        { Value: 1, Label: 'New', Color: '#0078d4' },
        { Value: 2, Label: 'In progress', Color: '#c19c00' },
        { Value: 3, Label: 'Waiting on customer', Color: '#8764b8' },
        { Value: 4, Label: 'Resolved', Color: '#107c10' },
    ] } },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'High', Color: '#d13438' },
        { Value: 2, Label: 'Normal', Color: '#605e5c' },
        { Value: 3, Label: 'Low', Color: '#8a8886' },
    ] } },
    { name: 'opened', displayName: 'Opened', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'assignee', displayName: 'Assigned to', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

export const TICKETS = [
    { ticketid: 't1', title: 'Cannot sign in after password reset', customer: 'Contoso', status: 1, priority: 1, opened: '2026-12-02', assignee: 'Anna Novak' },
    { ticketid: 't2', title: 'Invoice shows the wrong VAT rate', customer: 'Fabrikam', status: 2, priority: 1, opened: '2026-12-01', assignee: 'Ben Carter' },
    { ticketid: 't3', title: 'Export to Excel times out', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-30', assignee: 'Chloé Martin' },
    { ticketid: 't4', title: 'Add a second delivery address', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-28', assignee: 'Anna Novak' },
    { ticketid: 't5', title: 'Mobile app crashes on start', customer: 'Tailspin Toys', status: 1, priority: 1, opened: '2026-11-27', assignee: 'David Kim' },
    { ticketid: 't6', title: 'Reports load slowly on Mondays', customer: 'Woodgrove Bank', status: 4, priority: 2, opened: '2026-11-25', assignee: 'Ben Carter' },
    { ticketid: 't7', title: 'Change the company logo', customer: 'Proseware', status: 4, priority: 3, opened: '2026-11-24', assignee: 'Chloé Martin' },
    { ticketid: 't8', title: 'Two-factor codes arrive late', customer: 'Contoso', status: 2, priority: 1, opened: '2026-11-22', assignee: 'David Kim' },
    { ticketid: 't9', title: 'Missing translations in the Czech version', customer: 'Alpine Ski House', status: 3, priority: 2, opened: '2026-11-20', assignee: 'Anna Novak' },
    { ticketid: 't10', title: 'Duplicate order confirmation emails', customer: 'Wide World Importers', status: 1, priority: 2, opened: '2026-11-19', assignee: 'Ben Carter' },
    { ticketid: 't11', title: 'Price list import skips the last row', customer: 'Fabrikam', status: 4, priority: 2, opened: '2026-11-17', assignee: 'Chloé Martin' },
    { ticketid: 't12', title: 'Calendar shows the wrong time zone', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-15', assignee: 'David Kim' },
    { ticketid: 't13', title: 'Request a training session', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-12', assignee: 'Anna Novak' },
    { ticketid: 't14', title: 'Payment page returns an error', customer: 'Tailspin Toys', status: 4, priority: 1, opened: '2026-11-10', assignee: 'Ben Carter' },
    { ticketid: 't15', title: 'Archive old projects', customer: 'Woodgrove Bank', status: 1, priority: 3, opened: '2026-11-08', assignee: 'Chloé Martin' },
    { ticketid: 't16', title: 'Search ignores accented letters', customer: 'Proseware', status: 2, priority: 2, opened: '2026-11-05', assignee: 'David Kim' },
    { ticketid: 't17', title: 'Single sign-on with Entra ID', customer: 'Alpine Ski House', status: 3, priority: 1, opened: '2026-11-03', assignee: 'Anna Novak' },
    { ticketid: 't18', title: 'Dashboard totals do not match', customer: 'Wide World Importers', status: 4, priority: 1, opened: '2026-11-01', assignee: 'Ben Carter' },
]

export const createTicketsProvider = (pageSize?: number) => {
    const provider = new MemoryDataProvider({
        dataSource: TICKETS,
        metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket', QuickFindColumns: ['title', 'customer'] },
        columns: TICKET_COLUMNS,
        pageSize,
    })
    //what views and Edit columns may pick from
    provider.hooks.availableColumns.add(columns => columns.push(...TICKET_COLUMNS))
    return provider
}
`,ze=`import { IDatasetControlView, IDatasetControlViewDefinition } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { HIGH, RESOLVED } from './tickets'

export const VIEWS: IDatasetControlView[] = [
    { id: 'open', name: 'Open tickets' },
    { id: 'urgent', name: 'High priority' },
    { id: 'resolved', name: 'Resolved' },
]

//a column the view filters by must be in it, even hidden
export const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'urgent') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'priority', conditionOperator: Operators.Equal.Value, value: String(HIGH) }] })
        return { columns: [{ name: 'title' }, { name: 'status' }, { name: 'opened' }, { name: 'assignee' }, { name: 'priority', isHidden: true }] }
    }
    if (viewId === 'resolved') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(RESOLVED) }] })
        return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'opened' }, { name: 'status', isHidden: true }] }
    }
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(RESOLVED) }] })
    return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'status' }, { name: 'priority' }, { name: 'assignee' }] }
}
`,We=`import React from 'react'
import { Grid, createLocalStorageUserQueriesModule, createSortingModule, DatasetControl, IDatasetControl, IDatasetControlViewsStore } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'
import { getView, VIEWS } from './views'

//names what each view keeps besides its columns
declare module '@talxis/base-controls' {
    interface IUserQuerySavedValueMap {
        filtering: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null
        sorting: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[]
        searchQuery: string
    }
}

const userViews = createLocalStorageUserQueriesModule({ storageKey: 'guide.employees.searchViews' })

const onSetup = (control: IDatasetControl) => control.modules.observe('userQueries', userQueries => {
    //the values are read when the user saves a view, after the provider has loaded
    const removers = [
        userQueries.saveWithView('filtering', () => control.provider.getFiltering(), (filtering, provider) => provider.setFiltering(filtering)),
        userQueries.saveWithView('sorting', () => control.provider.getSorting(), (sorting, provider) => provider.setSorting(sorting)),
        userQueries.saveWithView('searchQuery', () => control.provider.getSearchQuery(), (query, provider) => provider.setSearchQuery(query)),
    ]
    return () => removers.forEach(remove => remove())
})

const loadEmployees = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createEmployeesProvider(),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => <DatasetControl.Root onLoad={loadEmployees} modules={[userViews]} onSetup={onSetup}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher>
                <DatasetControl.UserQueries.Root />
            </DatasetControl.ViewSwitcher>
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createSortingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,je=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const EMPLOYEE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { OptionSet: [
        { Value: 1, Label: 'Sales', Color: '#0078d4' },
        { Value: 2, Label: 'Engineering', Color: '#8764b8' },
        { Value: 3, Label: 'Support', Color: '#038387' },
        { Value: 4, Label: 'Finance', Color: '#c19c00' },
    ] } },
    { name: 'location', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'holiday', displayName: 'Holiday left (days)', dataType: DataTypes.WholeNone, visualSizeFactor: 150 },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 210 },
]

export const EMPLOYEES = [
    { employeeid: 'e1', name: 'Anna Novak', role: 'Account manager', department: 1, location: 'Prague', holiday: 12, email: 'anna.novak@contoso.example' },
    { employeeid: 'e2', name: 'Ben Carter', role: 'Account manager', department: 1, location: 'London', holiday: 4, email: 'ben.carter@contoso.example' },
    { employeeid: 'e3', name: 'Chloé Martin', role: 'Frontend developer', department: 2, location: 'Paris', holiday: 18, email: 'chloe.martin@contoso.example' },
    { employeeid: 'e4', name: 'David Kim', role: 'Backend developer', department: 2, location: 'Prague', holiday: 9, email: 'david.kim@contoso.example' },
    { employeeid: 'e5', name: 'Eva Svobodová', role: 'Engineering manager', department: 2, location: 'Brno', holiday: 21, email: 'eva.svobodova@contoso.example' },
    { employeeid: 'e6', name: 'Farid Haddad', role: 'Support specialist', department: 3, location: 'London', holiday: 7, email: 'farid.haddad@contoso.example' },
    { employeeid: 'e7', name: 'Greta Lund', role: 'Support lead', department: 3, location: 'Stockholm', holiday: 15, email: 'greta.lund@contoso.example' },
    { employeeid: 'e8', name: 'Hugo Weber', role: 'Controller', department: 4, location: 'Vienna', holiday: 11, email: 'hugo.weber@contoso.example' },
    { employeeid: 'e9', name: 'Ines Costa', role: 'Accountant', department: 4, location: 'Lisbon', holiday: 3, email: 'ines.costa@contoso.example' },
]

export const createEmployeesProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: EMPLOYEES,
        metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee', QuickFindColumns: ['name', 'role', 'location'] },
        columns: EMPLOYEE_COLUMNS,
    })
    //what views and Edit columns may pick from
    provider.hooks.availableColumns.add(columns => columns.push(...EMPLOYEE_COLUMNS))
    return provider
}
`,Ke=`import { IDatasetControlView, IDatasetControlViewDefinition } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'

const ENGINEERING = 2

export const VIEWS: IDatasetControlView[] = [
    { id: 'everyone', name: 'Everyone' },
    { id: 'engineering', name: 'Engineering' },
]

export const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'engineering') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'department', conditionOperator: Operators.Equal.Value, value: String(ENGINEERING) }] })
        return { columns: [{ name: 'name' }, { name: 'role' }, { name: 'location' }, { name: 'email' }, { name: 'department', isHidden: true }] }
    }
    provider.setFiltering(null)
    return { columns: [{ name: 'name' }, { name: 'role' }, { name: 'department' }, { name: 'location' }, { name: 'holiday' }] }
}
`,Ye=`import React from 'react'
import { Grid, DatasetControl } from '@talxis/base-controls'
import { createOrdersProvider } from './orders'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createOrdersProvider(5) })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <DatasetControl.PageSizeSwitcher pageSizes={[5, 10, 20]} />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,$e=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const CUSTOMERS = ['Contoso', 'Fabrikam', 'Northwind', 'Litware', 'Tailspin Toys', 'Woodgrove', 'Proseware', 'Alpine Ski House']

export const ORDER_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Open', Color: '#0078d4' },
        { Value: 2, Label: 'Shipped', Color: '#c19c00' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'orderdate', displayName: 'Ordered on', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
]

export const ORDERS = Array.from({ length: 64 }, (_, index) => ({
    orderid: \`o\${index + 1}\`,
    number: \`SO-\${1001 + index}\`,
    customer: CUSTOMERS[(index * 5) % CUSTOMERS.length],
    status: 1 + (index * 7) % 3,
    amount: 120 + (index * 379) % 2900,
    orderdate: new Date(2026, 10, 30 - Math.floor(index / 3)).toISOString().slice(0, 10),
}))

export const createOrdersProvider = (pageSize: number) => new MemoryDataProvider({
    dataSource: ORDERS,
    metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'salesorder' },
    columns: ORDER_COLUMNS,
    pageSize,
})
`,qe=`import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControlStore, useDataProviderEvents } from '@talxis/base-controls'
import { createProductsProvider } from './products'

const SearchResult = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded'])
    const query = provider.getSearchQuery()
    const count = provider.getPaging().totalResultCount
    if (!query) {
        return <Text>{count} products</Text>
    }
    return <Text>{count === 1 ? \`1 product matches "\${query}"\` : \`\${count} products match "\${query}"\`}</Text>
}

const loadProducts = async (): Promise<IDatasetControlStore> => {
    const provider = createProductsProvider()
    provider.setSearchQuery('Paper')
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadProducts}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SearchResult />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,Qe=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const PRODUCT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 200 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Paper', Color: '#0078d4' },
        { Value: 2, Label: 'Writing', Color: '#8764b8' },
        { Value: 3, Label: 'Desk', Color: '#c19c00' },
        { Value: 4, Label: 'Tech', Color: '#038387' },
    ] } },
    { name: 'price', displayName: 'Unit price', dataType: DataTypes.Currency, visualSizeFactor: 105 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 95 },
    { name: 'reorder', displayName: 'Reorder at', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'delivery', displayName: 'Next delivery', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
]

export const PRODUCTS = [
    { productid: 'p1', name: 'A4 copy paper, 500 sheets', category: 1, price: 5.49, stock: 420, reorder: 150, delivery: '2027-01-11' },
    { productid: 'p2', name: 'Recycled notebook', category: 1, price: 3.2, stock: 96, reorder: 60, delivery: '2027-01-18' },
    { productid: 'p3', name: 'Gel pen, black', category: 2, price: 1.15, stock: 1250, reorder: 400, delivery: '2027-01-11' },
    { productid: 'p4', name: 'Highlighter set', category: 2, price: 4.8, stock: 75, reorder: 80, delivery: '2027-01-25' },
    { productid: 'p5', name: 'Desk organiser', category: 3, price: 18.9, stock: 32, reorder: 20, delivery: '2027-02-01' },
    { productid: 'p6', name: 'Stapler, heavy duty', category: 3, price: 24.5, stock: 14, reorder: 15, delivery: '2027-01-25' },
    { productid: 'p7', name: 'Wireless mouse', category: 4, price: 19.99, stock: 58, reorder: 30, delivery: '2027-02-08' },
    { productid: 'p8', name: 'USB-C charger', category: 4, price: 29, stock: 21, reorder: 25, delivery: '2027-02-08' },
]

export const createProductsProvider = () => new MemoryDataProvider({
    dataSource: PRODUCTS,
    metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product', QuickFindColumns: ['name', 'category'] },
    columns: PRODUCT_COLUMNS,
})
`,Xe=`import React from 'react'
import { Grid, DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { createTicketsProvider, HIGH, RESOLVED } from './tickets'

const VIEWS: IDatasetControlView[] = [
    { id: 'open', name: 'Open tickets', default: true },
    { id: 'urgent', name: 'High priority' },
    { id: 'resolved', name: 'Resolved' },
]

//a column the view filters by must be in it, even hidden
const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'open') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(RESOLVED) }] })
        return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'status' }, { name: 'priority' }, { name: 'assignee' }] }
    }
    if (viewId === 'urgent') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [
            { attributeName: 'priority', conditionOperator: Operators.Equal.Value, value: String(HIGH) },
            { attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(RESOLVED) },
        ] })
        return { columns: [{ name: 'title' }, { name: 'status' }, { name: 'opened' }, { name: 'assignee' }, { name: 'priority', isHidden: true }] }
    }
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(RESOLVED) }] })
    return { columns: [{ name: 'title' }, { name: 'customer' }, { name: 'opened' }, { name: 'status', isHidden: true }] }
}

const loadTickets = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createTicketsProvider(),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => <DatasetControl.Root onLoad={loadTickets}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Je=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const HIGH = 1
export const RESOLVED = 4

export const TICKET_COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Ticket', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 280 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 170, metadata: { OptionSet: [
        { Value: 1, Label: 'New', Color: '#0078d4' },
        { Value: 2, Label: 'In progress', Color: '#c19c00' },
        { Value: 3, Label: 'Waiting on customer', Color: '#8764b8' },
        { Value: 4, Label: 'Resolved', Color: '#107c10' },
    ] } },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'High', Color: '#d13438' },
        { Value: 2, Label: 'Normal', Color: '#605e5c' },
        { Value: 3, Label: 'Low', Color: '#8a8886' },
    ] } },
    { name: 'opened', displayName: 'Opened', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'assignee', displayName: 'Assigned to', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

export const TICKETS = [
    { ticketid: 't1', title: 'Cannot sign in after password reset', customer: 'Contoso', status: 1, priority: 1, opened: '2026-12-02', assignee: 'Anna Novak' },
    { ticketid: 't2', title: 'Invoice shows the wrong VAT rate', customer: 'Fabrikam', status: 2, priority: 1, opened: '2026-12-01', assignee: 'Ben Carter' },
    { ticketid: 't3', title: 'Export to Excel times out', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-30', assignee: 'Chloé Martin' },
    { ticketid: 't4', title: 'Add a second delivery address', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-28', assignee: 'Anna Novak' },
    { ticketid: 't5', title: 'Mobile app crashes on start', customer: 'Tailspin Toys', status: 1, priority: 1, opened: '2026-11-27', assignee: 'David Kim' },
    { ticketid: 't6', title: 'Reports load slowly on Mondays', customer: 'Woodgrove Bank', status: 4, priority: 2, opened: '2026-11-25', assignee: 'Ben Carter' },
    { ticketid: 't7', title: 'Change the company logo', customer: 'Proseware', status: 4, priority: 3, opened: '2026-11-24', assignee: 'Chloé Martin' },
    { ticketid: 't8', title: 'Two-factor codes arrive late', customer: 'Contoso', status: 2, priority: 1, opened: '2026-11-22', assignee: 'David Kim' },
    { ticketid: 't9', title: 'Missing translations in the Czech version', customer: 'Alpine Ski House', status: 3, priority: 2, opened: '2026-11-20', assignee: 'Anna Novak' },
    { ticketid: 't10', title: 'Duplicate order confirmation emails', customer: 'Wide World Importers', status: 1, priority: 2, opened: '2026-11-19', assignee: 'Ben Carter' },
    { ticketid: 't11', title: 'Price list import skips the last row', customer: 'Fabrikam', status: 4, priority: 2, opened: '2026-11-17', assignee: 'Chloé Martin' },
    { ticketid: 't12', title: 'Calendar shows the wrong time zone', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-15', assignee: 'David Kim' },
    { ticketid: 't13', title: 'Request a training session', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-12', assignee: 'Anna Novak' },
    { ticketid: 't14', title: 'Payment page returns an error', customer: 'Tailspin Toys', status: 4, priority: 1, opened: '2026-11-10', assignee: 'Ben Carter' },
    { ticketid: 't15', title: 'Archive old projects', customer: 'Woodgrove Bank', status: 1, priority: 3, opened: '2026-11-08', assignee: 'Chloé Martin' },
    { ticketid: 't16', title: 'Search ignores accented letters', customer: 'Proseware', status: 2, priority: 2, opened: '2026-11-05', assignee: 'David Kim' },
    { ticketid: 't17', title: 'Single sign-on with Entra ID', customer: 'Alpine Ski House', status: 3, priority: 1, opened: '2026-11-03', assignee: 'Anna Novak' },
    { ticketid: 't18', title: 'Dashboard totals do not match', customer: 'Wide World Importers', status: 4, priority: 1, opened: '2026-11-01', assignee: 'Ben Carter' },
]

export const createTicketsProvider = (pageSize?: number) => {
    const provider = new MemoryDataProvider({
        dataSource: TICKETS,
        metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket', QuickFindColumns: ['title', 'customer'] },
        columns: TICKET_COLUMNS,
        pageSize,
    })
    //what views and Edit columns may pick from
    provider.hooks.availableColumns.add(columns => columns.push(...TICKET_COLUMNS))
    return provider
}
`,Ze=`import React from 'react'
import { Grid, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { MemoryDataProvider } from '@talxis/base-controls/data'
import { TICKET_COLUMNS, TICKETS } from './tickets'

//a new provider for every load, over the same rows
const loadTickets = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: TICKETS,
        metadata: { PrimaryIdAttribute: 'ticketid', PrimaryNameAttribute: 'title', LogicalName: 'ticket' },
        columns: TICKET_COLUMNS,
    }),
})

const GridExample = () => <DatasetControl.Root onLoad={loadTickets} height='420px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
`,et=`import { DataTypes, IColumn } from '@talxis/base-controls/data'

export const TICKET_COLUMNS: IColumn[] = [
    { name: 'title', displayName: 'Ticket', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 280 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 170, metadata: { OptionSet: [
        { Value: 1, Label: 'New', Color: '#0078d4' },
        { Value: 2, Label: 'In progress', Color: '#c19c00' },
        { Value: 3, Label: 'Waiting on customer', Color: '#8764b8' },
        { Value: 4, Label: 'Resolved', Color: '#107c10' },
    ] } },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'High', Color: '#d13438' },
        { Value: 2, Label: 'Normal', Color: '#605e5c' },
        { Value: 3, Label: 'Low', Color: '#8a8886' },
    ] } },
    { name: 'opened', displayName: 'Opened', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'assignee', displayName: 'Assigned to', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
]

export const TICKETS = [
    { ticketid: 't1', title: 'Cannot sign in after password reset', customer: 'Contoso', status: 1, priority: 1, opened: '2026-12-02', assignee: 'Anna Novak' },
    { ticketid: 't2', title: 'Invoice shows the wrong VAT rate', customer: 'Fabrikam', status: 2, priority: 1, opened: '2026-12-01', assignee: 'Ben Carter' },
    { ticketid: 't3', title: 'Export to Excel times out', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-30', assignee: 'Chloé Martin' },
    { ticketid: 't4', title: 'Add a second delivery address', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-28', assignee: 'Anna Novak' },
    { ticketid: 't5', title: 'Mobile app crashes on start', customer: 'Tailspin Toys', status: 1, priority: 1, opened: '2026-11-27', assignee: 'David Kim' },
    { ticketid: 't6', title: 'Reports load slowly on Mondays', customer: 'Woodgrove Bank', status: 4, priority: 2, opened: '2026-11-25', assignee: 'Ben Carter' },
    { ticketid: 't7', title: 'Change the company logo', customer: 'Proseware', status: 4, priority: 3, opened: '2026-11-24', assignee: 'Chloé Martin' },
    { ticketid: 't8', title: 'Two-factor codes arrive late', customer: 'Contoso', status: 2, priority: 1, opened: '2026-11-22', assignee: 'David Kim' },
    { ticketid: 't9', title: 'Missing translations in the Czech version', customer: 'Alpine Ski House', status: 3, priority: 2, opened: '2026-11-20', assignee: 'Anna Novak' },
    { ticketid: 't10', title: 'Duplicate order confirmation emails', customer: 'Wide World Importers', status: 1, priority: 2, opened: '2026-11-19', assignee: 'Ben Carter' },
    { ticketid: 't11', title: 'Price list import skips the last row', customer: 'Fabrikam', status: 4, priority: 2, opened: '2026-11-17', assignee: 'Chloé Martin' },
    { ticketid: 't12', title: 'Calendar shows the wrong time zone', customer: 'Northwind', status: 2, priority: 2, opened: '2026-11-15', assignee: 'David Kim' },
    { ticketid: 't13', title: 'Request a training session', customer: 'Litware', status: 3, priority: 3, opened: '2026-11-12', assignee: 'Anna Novak' },
    { ticketid: 't14', title: 'Payment page returns an error', customer: 'Tailspin Toys', status: 4, priority: 1, opened: '2026-11-10', assignee: 'Ben Carter' },
    { ticketid: 't15', title: 'Archive old projects', customer: 'Woodgrove Bank', status: 1, priority: 3, opened: '2026-11-08', assignee: 'Chloé Martin' },
    { ticketid: 't16', title: 'Search ignores accented letters', customer: 'Proseware', status: 2, priority: 2, opened: '2026-11-05', assignee: 'David Kim' },
    { ticketid: 't17', title: 'Single sign-on with Entra ID', customer: 'Alpine Ski House', status: 3, priority: 1, opened: '2026-11-03', assignee: 'Anna Novak' },
    { ticketid: 't18', title: 'Dashboard totals do not match', customer: 'Wide World Importers', status: 4, priority: 1, opened: '2026-11-01', assignee: 'Ben Carter' },
]
`,tt=`import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControl, IDatasetControlStore, useDataProviderEvents } from '@talxis/base-controls'
import { createStoresProvider } from './stores'

const SelectedCount = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onNewDataLoaded'])
    return <Text>{provider.getSelectedRecordIds().length} of {provider.getRecords().length} selected</Text>
}

const onSetup = (control: IDatasetControl) => control.notifications.add({
    id: 'sync',
    level: 'INFO',
    text: 'Opening hours come from the tills every night.',
    onDismiss: () => control.notifications.remove('sync'),
})

const loadStores = async (): Promise<IDatasetControlStore> => {
    const provider = createStoresProvider()
    provider.setSelectedRecordIds(['st1', 'st3'])
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadStores} onSetup={onSetup}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <Text variant='large'>Coffee shops</Text>
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
            <DatasetControl.EditColumns />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SelectedCount />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,at=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const STORE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 190 },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 90 },
    { name: 'sunday', displayName: 'Open on Sunday', dataType: DataTypes.TwoOptions, visualSizeFactor: 140, metadata: { OptionSet: [
        { Value: 0, Label: 'Closed', Color: '#8a8886' },
        { Value: 1, Label: 'Open', Color: '#107c10' },
    ] } },
    { name: 'delivery', displayName: 'Delivery', dataType: DataTypes.TwoOptions, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
]

export const STORES = [
    { storeid: 'st1', name: 'Old Town Roastery', city: 'Prague', manager: 'Anna Novak', seats: 42, sunday: true, delivery: true },
    { storeid: 'st2', name: 'Riverside Kiosk', city: 'Vienna', manager: 'Hugo Weber', seats: 8, sunday: false, delivery: false },
    { storeid: 'st3', name: 'Central Station', city: 'Berlin', manager: 'Lena Fischer', seats: 30, sunday: true, delivery: true },
    { storeid: 'st4', name: 'Harbour Front', city: 'Hamburg', manager: 'Jonas Becker', seats: 55, sunday: true, delivery: false },
    { storeid: 'st5', name: 'University Corner', city: 'Brno', manager: 'Eva Svobodová', seats: 24, sunday: false, delivery: true },
    { storeid: 'st6', name: 'Airport Gate B', city: 'Munich', manager: 'Paul Wagner', seats: 16, sunday: true, delivery: false },
]

export const createStoresProvider = () => new MemoryDataProvider({
    dataSource: STORES,
    metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store', QuickFindColumns: ['name', 'city'] },
    columns: STORE_COLUMNS,
})
`,nt=`import React from 'react'
import { Toggle } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { createInvoicesProvider } from './invoices'

const GridExample = () => {
    const [isServiceUp, setIsServiceUp] = React.useState(false)
    const isServiceUpRef = React.useRef(isServiceUp)
    isServiceUpRef.current = isServiceUp

    //stands in for your API
    const loadInvoices = async (): Promise<IDatasetControlStore> => {
        await new Promise(resolve => setTimeout(resolve, 600))
        if (!isServiceUpRef.current) {
            throw Object.assign(new Error('The invoice service did not answer.'), { cause: 'GET /api/invoices returned 503 Service Unavailable.' })
        }
        return { provider: createInvoicesProvider() }
    }

    return <>
        <Toggle label='Invoice service' inlineLabel onText='Up' offText='Down' checked={isServiceUp} onChange={(_, checked) => setIsServiceUp(!!checked)} />
        <DatasetControl.Root onLoad={loadInvoices}>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </>
}
`,ot=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const INVOICE_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Draft', Color: '#605e5c' },
        { Value: 2, Label: 'Sent', Color: '#0078d4' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 120, metadata: { MinValue: 0, MaxValue: 30 } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const INVOICES = [
    { invoiceid: 'i1', number: 'INV-2041', customer: 'Contoso', status: 2, amount: 12400, discount: 10, due: '2026-12-15' },
    { invoiceid: 'i2', number: 'INV-2042', customer: 'Fabrikam', status: 1, amount: 3150, discount: 15, due: '2027-01-05' },
    { invoiceid: 'i3', number: 'INV-2043', customer: 'Northwind Traders', status: 3, amount: 8900, discount: 0, due: '2026-11-30' },
    { invoiceid: 'i4', number: 'INV-2044', customer: 'Litware', status: 2, amount: 21500, discount: 15, due: '2026-12-20' },
    { invoiceid: 'i5', number: 'INV-2045', customer: 'Tailspin Toys', status: 1, amount: 1780, discount: 5, due: '2027-01-12' },
    { invoiceid: 'i6', number: 'INV-2046', customer: 'Woodgrove Bank', status: 3, amount: 46000, discount: 20, due: '2026-11-25' },
    { invoiceid: 'i7', number: 'INV-2047', customer: 'Proseware', status: 2, amount: 6300, discount: 0, due: '2026-12-28' },
    { invoiceid: 'i8', number: 'INV-2048', customer: 'Alpine Ski House', status: 1, amount: 2450, discount: 10, due: '2027-01-19' },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
    columns: INVOICE_COLUMNS,
})
`,rt=`import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { Grid, createSortingModule, DatasetControl, StateProvider } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

const GridExample = () => {
    const [isOpen, setIsOpen] = React.useState(true)
    return <StateProvider>
        <DefaultButton iconProps={{ iconName: isOpen ? 'ChromeClose' : 'OpenPane' }} text={isOpen ? 'Close the list' : 'Open the list'} onClick={() => setIsOpen(!isOpen)} />
        {isOpen && <DatasetControl.Root stateKey='employees' onLoad={async () => ({ provider: createEmployeesProvider(5) })}>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors modules={[createSortingModule()]} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End>
                    <DatasetControl.Pagination />
                </DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl.Root>}
    </StateProvider>
}
`,st=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const EMPLOYEE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { OptionSet: [
        { Value: 1, Label: 'Sales', Color: '#0078d4' },
        { Value: 2, Label: 'Engineering', Color: '#8764b8' },
        { Value: 3, Label: 'Support', Color: '#038387' },
        { Value: 4, Label: 'Finance', Color: '#c19c00' },
    ] } },
    { name: 'location', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'holiday', displayName: 'Holiday left (days)', dataType: DataTypes.WholeNone, visualSizeFactor: 150 },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 210 },
]

export const EMPLOYEES = [
    { employeeid: 'e1', name: 'Anna Novak', role: 'Account manager', department: 1, location: 'Prague', holiday: 12, email: 'anna.novak@contoso.example' },
    { employeeid: 'e2', name: 'Ben Carter', role: 'Account manager', department: 1, location: 'London', holiday: 4, email: 'ben.carter@contoso.example' },
    { employeeid: 'e3', name: 'Chloé Martin', role: 'Frontend developer', department: 2, location: 'Paris', holiday: 18, email: 'chloe.martin@contoso.example' },
    { employeeid: 'e4', name: 'David Kim', role: 'Backend developer', department: 2, location: 'Prague', holiday: 9, email: 'david.kim@contoso.example' },
    { employeeid: 'e5', name: 'Eva Svobodová', role: 'Engineering manager', department: 2, location: 'Brno', holiday: 21, email: 'eva.svobodova@contoso.example' },
    { employeeid: 'e6', name: 'Farid Haddad', role: 'Support specialist', department: 3, location: 'London', holiday: 7, email: 'farid.haddad@contoso.example' },
    { employeeid: 'e7', name: 'Greta Lund', role: 'Support lead', department: 3, location: 'Stockholm', holiday: 15, email: 'greta.lund@contoso.example' },
    { employeeid: 'e8', name: 'Hugo Weber', role: 'Controller', department: 4, location: 'Vienna', holiday: 11, email: 'hugo.weber@contoso.example' },
    { employeeid: 'e9', name: 'Ines Costa', role: 'Accountant', department: 4, location: 'Lisbon', holiday: 3, email: 'ines.costa@contoso.example' },
]

export const createEmployeesProvider = (pageSize?: number) => new MemoryDataProvider({
    dataSource: EMPLOYEES,
    metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee', QuickFindColumns: ['name', 'role', 'location'] },
    columns: EMPLOYEE_COLUMNS,
    pageSize,
})
`,it=`import React from 'react'
import { Form, IXrmFormContext } from '@talxis/base-controls'
import { account } from './account'
import { FORM_XML } from './formXml'

const onFormReady = ({ formContext }: { formContext: IXrmFormContext }) => {
    formContext.data.entity.addOnSave((context: { getEventArgs(): { preventDefault(): void } }) => {
        const website: string | null = formContext.getAttribute('websiteurl').getValue()
        if (website && !website.startsWith('https://')) {
            context.getEventArgs().preventDefault()
            formContext.ui.setFormNotification('The website must start with https://.', 'ERROR', 'website')
            return
        }
        formContext.ui.clearFormNotification('website')
    })
}

const GridExample = () => <Form.Xrm.Root onLoad={async () => ({ record: account, formXml: FORM_XML })} onFormReady={onFormReady} />
`,lt=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
    ],
    data: {
        accountid: '4d6a1e3b-7f2c-4b98-8e05-c3a9f1d7b264',
        name: 'Fabrikam, Inc.',
        websiteurl: 'http://fabrikam.example',
        telephone1: '+1 206 555 0147',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    save: async record => {
        await new Promise(resolve => setTimeout(resolve, 600))
        const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
        return { recordId: record.getRecordId(), success: true, fields }
    },
})
`,dt=`const cell = (field: string, label: string) => \`<cell showlabel="true">
    <labels><label description="\${label}" languagecode="1033" /></labels>
    <control id="\${field}" datafieldname="\${field}" />
</cell>\`

export const FORM_XML = \`<form>
  <tabs>
    <tab name="summary" showlabel="true" expanded="true">
      <labels><label description="Summary" languagecode="1033" /></labels>
      <columns>
        <column width="100%">
          <sections>
            <section name="account" showlabel="true" columns="1">
              <labels><label description="Account" languagecode="1033" /></labels>
              <rows>
                <row>\${cell('name', 'Account name')}</row>
                <row>\${cell('websiteurl', 'Website')}</row>
                <row>\${cell('telephone1', 'Phone')}</row>
              </rows>
            </section>
          </sections>
        </column>
      </columns>
    </tab>
  </tabs>
</form>\`
`,ct=`import React from 'react'
import { Form, IXrmFormContext } from '@talxis/base-controls'
import { account } from './account'
import { FORM_XML } from './formXml'

//your form script, run with a Dataverse-style formContext
const onFormReady = ({ formContext }: { formContext: IXrmFormContext }) => {
    const onHold = formContext.getAttribute('creditonhold')
    const reason = formContext.getAttribute('description')
    const showReason = () => {
        //a two options value comes back as '0' or '1' here
        const isOnHold = Number(onHold.getValue()) === 1
        formContext.getControl('description').setVisible(isOnHold)
        reason.setRequiredLevel(isOnHold ? 'required' : 'none')
    }
    onHold.addOnChange(showReason)
    showReason()
}

const GridExample = () => <Form.Xrm.Root onLoad={async () => ({ record: account, formXml: FORM_XML })} onFormReady={onFormReady} />
`,mt=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const YES_NO = [
    { Value: 0, Label: 'No', Color: '#605e5c' },
    { Value: 1, Label: 'Yes', Color: '#d13438' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'creditonhold', displayName: 'Credit on hold', dataType: DataTypes.TwoOptions, metadata: { OptionSet: YES_NO } },
        { name: 'description', displayName: 'Reason', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '9c2a7e14-5f3b-4d08-b6e1-3a7f9d0c5e28',
        name: 'Litware, Inc.',
        telephone1: '+1 425 555 0182',
        websiteurl: 'https://litware.example',
        creditonhold: true,
        description: null,
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
`,ut=`const cell = (field: string, label: string) => \`<cell showlabel="true">
    <labels><label description="\${label}" languagecode="1033" /></labels>
    <control id="\${field}" datafieldname="\${field}" />
</cell>\`

export const FORM_XML = \`<form>
  <tabs>
    <tab name="summary" showlabel="true" expanded="true">
      <labels><label description="Summary" languagecode="1033" /></labels>
      <columns>
        <column width="50%">
          <sections>
            <section name="contact" showlabel="true" columns="1">
              <labels><label description="Contact" languagecode="1033" /></labels>
              <rows>
                <row>\${cell('name', 'Account name')}</row>
                <row>\${cell('telephone1', 'Phone')}</row>
                <row>\${cell('websiteurl', 'Website')}</row>
              </rows>
            </section>
          </sections>
        </column>
        <column width="50%">
          <sections>
            <section name="credit" showlabel="true" columns="1">
              <labels><label description="Credit" languagecode="1033" /></labels>
              <rows>
                <row>\${cell('creditonhold', 'Credit on hold')}</row>
                <row>\${cell('description', 'Reason')}</row>
              </rows>
            </section>
          </sections>
        </column>
      </columns>
    </tab>
  </tabs>
</form>\`
`,pt=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { Text } from '@fluentui/react'
import { account } from './account'
import { StarRating } from './StarRating'

const GridExample = () => {
    const [satisfaction, setSatisfaction] = React.useState(String(account.getValue('satisfaction')))

    return <div>
        <Form.Root
            onLoad={async () => ({ record: account })}
            onFieldValueChanged={(name, value) => name === 'satisfaction' && setSatisfaction(String(value))}>
            <Form.Ribbon />
            <Form.Section label='Account' layout={{ lg: 1 }}>
                <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='satisfaction'>
                    <Form.Cell><Form.Control components={{ onRenderControl: props => <StarRating {...props} /> }} /></Form.Cell>
                </Form.Field>
                <Form.Field name='feedback'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
        <Text block styles={{ root: { marginTop: 12 } }}>Satisfaction in the record: {satisfaction}</Text>
    </div>
}
`,yt=`import React from 'react'
import { IControlRenderProps, useField } from '@talxis/base-controls'
import { Rating, RatingSize } from '@fluentui/react'

export const StarRating = (props: IControlRenderProps) => {
    const field = useField()
    const rating = Number(field?.getValue() ?? 0)

    return <Rating
        id={props.id}
        max={5}
        size={RatingSize.Large}
        rating={rating}
        allowZeroStars
        disabled={props.disabled}
        ariaLabel={props.field.getColumn().displayName}
        ariaLabelFormat='{0} of {1} stars'
        onChange={(_, value) => field?.setValue(value ?? 0)} />
}
`,gt=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'satisfaction', displayName: 'Satisfaction', dataType: DataTypes.WholeNone, metadata: { MinValue: 0, MaxValue: 5 } },
        { name: 'feedback', displayName: 'Last feedback', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '6f1c2d8e-4a7b-4c3e-9d52-8b0e1f7a3c46',
        name: 'Wide World Importers',
        satisfaction: 4,
        feedback: 'Quick delivery, but the invoices arrive late.',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
`,ht=`import React from 'react'
import { Form, useField } from '@talxis/base-controls'
import { Persona, PersonaSize, Stack } from '@fluentui/react'

export const AccountRibbon = (props: React.ComponentProps<typeof Form.Ui.Ribbon.CommandBar>) => {
    const name = useField('name')
    const industry = useField('industrycode')

    return <Stack tokens={{ childrenGap: 8, padding: '0 0 8px' }}>
        <Persona text={name?.getFormattedValue() || 'Unnamed account'} secondaryText={industry?.getFormattedValue() ?? ''} size={PersonaSize.size48} />
        <Form.Ui.Ribbon.CommandBar {...props} />
    </Stack>
}
`,kt=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { account } from './account'
import { AccountRibbon } from './AccountRibbon'

const GridExample = () => <Form.Root onLoad={async () => ({ record: account })}>
    <Form.Ribbon components={{ onRender: props => <AccountRibbon {...props} /> }} />
    <Form.Section label='Account' layout={{ lg: 2 }}>
        <Form.Field name='name'><Form.Cell id='name'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='industrycode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='telephone1'><Form.Cell id='phone'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='websiteurl'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
</Form.Root>
`,bt=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const INDUSTRIES = [
    { Value: 1, Label: 'Consulting', Color: '#0078d4' },
    { Value: 2, Label: 'Manufacturing', Color: '#8764b8' },
    { Value: 3, Label: 'Retail', Color: '#038387' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'industrycode', displayName: 'Industry', dataType: DataTypes.OptionSet, metadata: { OptionSet: INDUSTRIES } },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
    ],
    data: {
        accountid: '1d9f3b6a-8c2e-4e5f-a7b1-0c6d4e8f2a93',
        name: 'Adventure Works',
        industrycode: 3,
        telephone1: '+44 20 7946 0321',
        websiteurl: 'https://adventure-works.example',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    save: async record => {
        await new Promise(resolve => setTimeout(resolve, 600))
        const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
        return { recordId: record.getRecordId(), success: true, fields }
    },
})
`,St=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { account } from './account'
import { StepTabs } from './StepTabs'

const GridExample = () => {
    const [tab, setTab] = React.useState('company')

    return <Form.Root onLoad={async () => ({ record: account })}>
        <Form.Ribbon />
        <Form.Notifications />
        <Form.Tabs expandedTab={tab} onTabChange={setTab} components={{ onRender: props => <StepTabs {...props} /> }}>
            <Form.Tab id='company' label='Company'>
                <Form.Column>
                    <Form.Section label='Company' layout={{ lg: 1 }}>
                        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='websiteurl'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
            <Form.Tab id='contact' label='Contact'>
                <Form.Column>
                    <Form.Section label='Main contact' layout={{ lg: 1 }}>
                        <Form.Field name='contactname'><Form.Cell id='contactname'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='emailaddress1'><Form.Cell id='email'><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
            <Form.Tab id='billing' label='Billing'>
                <Form.Column>
                    <Form.Section label='Billing' layout={{ lg: 1 }}>
                        <Form.Field name='paymentterms'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='creditlimit'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
        </Form.Tabs>
    </Form.Root>
}
`,ft=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { DefaultButton, PrimaryButton, Stack, Text } from '@fluentui/react'

export const StepTabs = (props: React.ComponentProps<typeof Form.Ui.Tabs.Pivot>) => {
    const index = props.tabs.findIndex(tab => tab.id === props.selectedTabId)
    const goTo = (step: number) => props.onSelect(props.tabs[step].id)

    return <>
        <Form.Ui.Tabs.Pivot {...props} tabs={props.tabs.map((tab, i) => ({ ...tab, label: \`\${i + 1}. \${tab.label}\` }))} />
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8, padding: '12px 0 0' }}>
            <Text styles={{ root: { flexGrow: 1 } }}>Step {index + 1} of {props.tabs.length}</Text>
            <DefaultButton text='Back' disabled={index === 0} onClick={() => goTo(index - 1)} />
            <PrimaryButton text='Next' disabled={index === props.tabs.length - 1} onClick={() => goTo(index + 1)} />
        </Stack>
    </>
}
`,vt=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const PAYMENT_TERMS = [
    { Value: 1, Label: 'Net 15', Color: '#107c10' },
    { Value: 2, Label: 'Net 30', Color: '#0078d4' },
    { Value: 3, Label: 'Net 60', Color: '#ca5010' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'contactname', displayName: 'Contact', dataType: DataTypes.SingleLineText },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'paymentterms', displayName: 'Payment terms', dataType: DataTypes.OptionSet, metadata: { OptionSet: PAYMENT_TERMS } },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency, metadata: { MinValue: 0 } },
    ],
    data: {
        accountid: '2b8e5f1a-9c3d-4e70-a6b4-1f0d7c9e2a35',
        name: 'Proseware, Inc.',
        websiteurl: 'https://proseware.example',
        contactname: 'Lena Fischer',
        emailaddress1: 'purchasing@proseware.example',
        paymentterms: 2,
        creditlimit: 20000,
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
`,Ct=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { order } from './order'
import { OrderFields } from './OrderFields'

const GridExample = () => <Form.Root onLoad={async () => ({ record: order })}>
    <Form.Ribbon />
    <Form.Notifications />
    <OrderFields />
</Form.Root>
`,Tt=`import React from 'react'
import { Form, useField } from '@talxis/base-controls'
import { INVOICE } from './order'

//RequiredLevelEnum.None and RequiredLevelEnum.ApplicationRequired
const NONE = 0
const REQUIRED = 2

export const OrderFields = () => {
    const isInvoice = Number(useField('paymentmethod')?.getValue()) === INVOICE
    //a two-options field holds '1' or '0'
    const deliversElsewhere = useField('deliverelsewhere')?.getValue() === '1'
    const orderNumberLevel = isInvoice ? REQUIRED : NONE
    const addressLevel = deliversElsewhere ? REQUIRED : NONE

    return <>
        <Form.Section label='Payment' layout={{ lg: 1 }}>
            <Form.Field name='customer'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='paymentmethod'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='ponumber' requiredLevel={orderNumberLevel}>
                <Form.Cell id='ponumber' requiredLevel={orderNumberLevel}><Form.Control disabled={!isInvoice} /></Form.Cell>
            </Form.Field>
            <Form.Field name='deliverelsewhere'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        </Form.Section>
        <Form.Section label='Delivery address' layout={{ lg: 1 }} visible={deliversElsewhere}>
            <Form.Field name='deliverystreet' requiredLevel={addressLevel}>
                <Form.Cell requiredLevel={addressLevel}><Form.Control /></Form.Cell>
            </Form.Field>
            <Form.Field name='deliverycity' requiredLevel={addressLevel}>
                <Form.Cell requiredLevel={addressLevel}><Form.Control /></Form.Cell>
            </Form.Field>
        </Form.Section>
    </>
}
`,xt=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const CARD = 1
export const INVOICE = 2

const PAYMENT_METHODS = [
    { Value: CARD, Label: 'Card', Color: '#0078d4' },
    { Value: INVOICE, Label: 'Invoice', Color: '#8764b8' },
]

const YES_NO = [
    { Value: 0, Label: 'No', Color: '#605e5c' },
    { Value: 1, Label: 'Yes', Color: '#107c10' },
]

export const order = createMemoryRecord({
    columns: [
        { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
        { name: 'paymentmethod', displayName: 'Payment', dataType: DataTypes.OptionSet, metadata: { OptionSet: PAYMENT_METHODS } },
        { name: 'ponumber', displayName: 'Purchase order', dataType: DataTypes.SingleLineText },
        { name: 'deliverelsewhere', displayName: 'Deliver elsewhere', dataType: DataTypes.TwoOptions, metadata: { OptionSet: YES_NO } },
        { name: 'deliverystreet', displayName: 'Street', dataType: DataTypes.SingleLineText },
        { name: 'deliverycity', displayName: 'City', dataType: DataTypes.SingleLineText },
    ],
    data: {
        orderid: '3f6b1d2e-8c47-4a95-b1e0-7d2c4f9a6e13',
        customer: 'Contoso Pharmaceuticals',
        paymentmethod: CARD,
        ponumber: null,
        deliverelsewhere: false,
        deliverystreet: null,
        deliverycity: null,
    },
    metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'customer' },
})
`,wt=`import React from 'react'
import { Form, IFormApi } from '@talxis/base-controls'
import { Dropdown } from '@fluentui/react'
import { company, REGISTER } from './company'

const GridExample = () => {
    const [api, setApi] = React.useState<IFormApi>()

    const fillFrom = (companyNumber: string) => {
        const entry = REGISTER.find(item => item.companynumber === companyNumber)
        if (!api || !entry) {
            return
        }
        Object.entries(entry).forEach(([name, value]) => api.getField(name).setValue(value))
    }

    return <div>
        <Dropdown
            label='Fill in from the company register'
            placeholder='Pick a company'
            disabled={!api}
            options={REGISTER.map(item => ({ key: item.companynumber, text: \`\${item.name} (\${item.companynumber})\` }))}
            onChange={(_, option) => option && fillFrom(String(option.key))}
            styles={{ root: { maxWidth: 360, marginBottom: 12 } }} />
        <Form.Root onLoad={async () => ({ record: company })} onFormReady={setApi}>
            <Form.Ribbon />
            <Form.Section label='Company' layout={{ lg: 2 }}>
                <Form.Field name='companynumber'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='street'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='city'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='employees'><Form.Cell id='employees'><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
    </div>
}
`,Dt=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const company = createMemoryRecord({
    columns: [
        { name: 'companynumber', displayName: 'Company number', dataType: DataTypes.SingleLineText },
        { name: 'name', displayName: 'Company name', dataType: DataTypes.SingleLineText },
        { name: 'street', displayName: 'Street', dataType: DataTypes.SingleLineText },
        { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
        { name: 'employees', displayName: 'Employees', dataType: DataTypes.WholeNone },
    ],
    data: {
        accountid: '6e0d9a3b-27c4-4f1e-9b58-1a4c7e2d8f60',
        companynumber: null,
        name: null,
        street: null,
        city: null,
        employees: null,
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})

//stands in for a public company register
export const REGISTER = [
    { companynumber: '04512873', name: 'Northwind Traders Ltd', street: '12 Wharf Road', city: 'London', employees: 240 },
    { companynumber: '09877321', name: 'Fourth Coffee Ltd', street: '3 Deansgate', city: 'Manchester', employees: 58 },
    { companynumber: '11230456', name: 'Tailspin Toys plc', street: '88 Queen Street', city: 'Glasgow', employees: 1120 },
]
`,_t=`import React from 'react'
import { Form, INotificationMessage, useField, usePcfContext } from '@talxis/base-controls'

export const AccountMessages = () => {
    const { formatting } = usePcfContext()
    const limit = Number(useField('creditlimit')?.getValue() ?? 0)
    const balance = Number(useField('openbalance')?.getValue() ?? 0)
    //a two-options field holds '1' or '0'
    const isOnHold = useField('creditonhold')?.getValue() === '1'

    const messages: INotificationMessage[] = []
    if (balance > limit) {
        messages.push({ level: 'WARNING', text: \`Unpaid invoices are \${formatting.formatCurrency(balance - limit, 2)} over the credit limit.\` })
    }
    if (isOnHold) {
        messages.push({ level: 'INFO', text: 'Credit is on hold: new orders wait for approval.' })
    }

    return <Form.Notifications messages={messages} />
}
`,Rt=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { account } from './account'
import { AccountMessages } from './AccountMessages'

const GridExample = () => <Form.Root onLoad={async () => ({ record: account })}>
    <Form.Ribbon />
    <AccountMessages />
    <Form.Section label='Credit' layout={{ lg: 1 }}>
        <Form.Field name='name'><Form.Cell id='name'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='creditlimit'><Form.Cell id='creditlimit'><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='openbalance'><Form.Cell><Form.Control disabled /></Form.Cell></Form.Field>
        <Form.Field name='creditonhold'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
</Form.Root>
`,It=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const YES_NO = [
    { Value: 0, Label: 'No', Color: '#605e5c' },
    { Value: 1, Label: 'Yes', Color: '#d13438' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency, metadata: { MinValue: 0 } },
        { name: 'openbalance', displayName: 'Unpaid invoices', dataType: DataTypes.Currency },
        { name: 'creditonhold', displayName: 'Credit on hold', dataType: DataTypes.TwoOptions, metadata: { OptionSet: YES_NO } },
    ],
    data: {
        accountid: '2b8f4c61-9d3e-4a70-8e15-c6a0b7d3f924',
        name: 'Alpine Ski House',
        creditlimit: 30000,
        openbalance: 34500,
        creditonhold: false,
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
`,Nt=`import React from 'react'
import dayjs from 'dayjs'
import { Form, usePcfContext } from '@talxis/base-controls'
import { Text } from '@fluentui/react'
import { contact } from './contact'

const GridExample = () => {
    const { formatting } = usePcfContext()
    const [status, setStatus] = React.useState('All changes saved')

    return <div>
        <Form.Root
            enableAutoSave
            onLoad={async () => ({ record: contact })}
            onBeforeSave={() => setStatus('Saving…')}
            onAfterSave={({ success }) => setStatus(success ? \`Saved at \${dayjs().format(formatting.dateFormattingInfo.shortTimePattern)}\` : 'Not saved: see the message above')}>
            <Form.Notifications />
            <Form.Section label='Contact' layout={{ lg: 1 }}>
                <Form.Field name='fullname'><Form.Cell id='fullname'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='jobtitle'><Form.Cell id='jobtitle'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='emailaddress1'><Form.Cell id='email'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='description'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
        <Text block styles={{ root: { marginTop: 12 } }}>{status}</Text>
    </div>
}
`,Et=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'
import type { IRecord } from '@talxis/base-controls/data'

//stands in for your API
const save = async (record: IRecord) => {
    await new Promise(resolve => setTimeout(resolve, 700))
    const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
    const email = String(record.getValue('emailaddress1') ?? '')
    if (email.endsWith('@example.com')) {
        return {
            recordId: record.getRecordId(),
            success: false,
            fields,
            errors: [{ fieldName: 'emailaddress1', message: 'Addresses at example.com bounce: ask for a work address.' }],
        }
    }
    return { recordId: record.getRecordId(), success: true, fields }
}

export const contact = createMemoryRecord({
    columns: [
        { name: 'fullname', displayName: 'Full name', dataType: DataTypes.SingleLineText },
        { name: 'jobtitle', displayName: 'Job title', dataType: DataTypes.SingleLineText },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'description', displayName: 'Notes', dataType: DataTypes.Multiple },
    ],
    data: {
        contactid: '7a3e9f02-6b1d-4c58-a2e4-0f9b8d1c3e75',
        fullname: 'Petra Novotná',
        jobtitle: 'Head of purchasing',
        emailaddress1: 'petra.novotna@fabrikam.example',
        description: 'Prefers a call before nine.',
    },
    metadata: { PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' },
    save,
})
`,Pt=`import React from 'react'
import { DefaultButton, DialogFooter, PrimaryButton } from '@fluentui/react'
import { Dialog, useForm, usePcfContext } from '@talxis/base-controls'

const LIMIT = 20

export const DiscountCheck = () => {
    const form = useForm()
    const { formatting } = usePcfContext()
    const limit = formatting.formatPercent(LIMIT / 100, 0)
    const [answer, setAnswer] = React.useState<(isConfirmed: boolean) => void>()

    React.useEffect(() => form.addSaveBlocker(async request => {
        if (Number(form.getField('discount').getValue()) <= LIMIT) {
            return
        }
        const isConfirmed = await new Promise<boolean>(resolve => setAnswer(() => resolve))
        setAnswer(undefined)
        request.isBlocked = !isConfirmed
    }), [form])

    return <Dialog
        hidden={!answer}
        onDismiss={() => answer?.(false)}
        dialogContentProps={{ title: \`Give more than \${limit} off?\`, subText: \`Discounts over \${limit} need a reason in the sales review.\` }}>
        <DialogFooter>
            <PrimaryButton text='Save anyway' onClick={() => answer?.(true)} />
            <DefaultButton text='Go back' onClick={() => answer?.(false)} />
        </DialogFooter>
    </Dialog>
}
`,Lt=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { quote } from './quote'
import { DiscountCheck } from './DiscountCheck'

const GridExample = () => <Form.Root onLoad={async () => ({ record: quote })}>
    <Form.Ribbon />
    <DiscountCheck />
    <Form.Section label='Quote' layout={{ lg: 1 }}>
        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='amount'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        <Form.Field name='discount'><Form.Cell id='discount'><Form.Control /></Form.Cell></Form.Field>
    </Form.Section>
</Form.Root>
`,Mt=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const quote = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Quote', dataType: DataTypes.SingleLineText },
        { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, metadata: { MinValue: 0 } },
        { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.WholeNone, metadata: { MinValue: 0, MaxValue: 100 } },
    ],
    data: {
        quoteid: '0c5d7b28-4e9a-4f13-8b62-d3a1e7f0c946',
        name: 'Office chairs for Tailspin Toys',
        amount: 18400,
        discount: 35,
    },
    metadata: { PrimaryIdAttribute: 'quoteid', PrimaryNameAttribute: 'name' },
})
`,Ft=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { Text } from '@fluentui/react'
import { account } from './account'

const GridExample = () => {
    const [lastChange, setLastChange] = React.useState('nothing yet')

    return <div>
        <Form.Root
            onLoad={async () => ({ record: account })}
            onFieldValueChanged={name => setLastChange(name)}>
            <Form.Ribbon />
            <Form.Section label='Account' layout={{ lg: 2 }}>
                <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='telephone1'><Form.Cell id='phone'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='emailaddress1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='creditlimit'><Form.Cell id='creditlimit'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='customersince'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='description'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
        <Text block styles={{ root: { marginTop: 12 } }}>Last changed field: {lastChange}</Text>
    </div>
}
`,At=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency },
        { name: 'customersince', displayName: 'Customer since', dataType: DataTypes.DateAndTimeDateOnly },
        { name: 'description', displayName: 'About', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '3f2b8c1e-5d4a-4e7b-9c61-2a8f0d7e4b15',
        name: 'Contoso Ltd.',
        telephone1: '+420 222 512 300',
        emailaddress1: 'office@contoso.example',
        creditlimit: 40000,
        customersince: '2019-04-01',
        description: 'Makes office furniture and sells it through dealers in Central Europe.',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
`,Ot=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { account } from './account'

const GridExample = () => {
    const [tab, setTab] = React.useState('summary')

    return <Form.Root onLoad={async () => ({ record: account })}>
        <Form.Tabs expandedTab={tab} onTabChange={setTab}>
            <Form.Tab id='summary' label='Summary'>
                <Form.Column>
                    <Form.Section label='Contact' layout={{ lg: 1 }}>
                        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='telephone1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='emailaddress1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
                <Form.Column>
                    <Form.Section label='Company' layout={{ lg: 1 }}>
                        <Form.Field name='industrycode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='numberofemployees'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='revenue'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
            <Form.Tab id='address' label='Address'>
                <Form.Column>
                    <Form.Section label='Head office' layout={{ lg: 2 }} cellLabelPosition='Top'>
                        <Form.Field name='address1_line1'><Form.Cell id='street' colspan={2}><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_postalcode'><Form.Cell id='postalcode'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_city'><Form.Cell id='city'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_country'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
        </Form.Tabs>
    </Form.Root>
}
`,Gt=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const INDUSTRIES = [
    { Value: 1, Label: 'Consulting', Color: '#0078d4' },
    { Value: 2, Label: 'Manufacturing', Color: '#8764b8' },
    { Value: 3, Label: 'Retail', Color: '#038387' },
]

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'industrycode', displayName: 'Industry', dataType: DataTypes.OptionSet, metadata: { OptionSet: INDUSTRIES } },
        { name: 'numberofemployees', displayName: 'Employees', dataType: DataTypes.WholeNone },
        { name: 'revenue', displayName: 'Annual revenue', dataType: DataTypes.Currency },
        { name: 'address1_line1', displayName: 'Street', dataType: DataTypes.SingleLineText },
        { name: 'address1_city', displayName: 'City', dataType: DataTypes.SingleLineText },
        { name: 'address1_postalcode', displayName: 'Postal code', dataType: DataTypes.SingleLineText },
        { name: 'address1_country', displayName: 'Country', dataType: DataTypes.SingleLineText },
    ],
    data: {
        accountid: '8a41d2c7-1b0e-4f39-a6d5-7c2e9b3f1a08',
        name: 'Fabrikam Logistics',
        telephone1: '+49 30 901 820',
        emailaddress1: 'hello@fabrikam.example',
        industrycode: 2,
        numberofemployees: 85,
        revenue: 4200000,
        address1_line1: 'Friedrichstraße 68',
        address1_city: 'Berlin',
        address1_postalcode: '10117',
        address1_country: 'Germany',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
})
`,Vt=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { Toggle } from '@fluentui/react'
import { invoice } from './invoice'

const GridExample = () => {
    const [isSent, setIsSent] = React.useState(false)

    return <div>
        <Toggle label='Sent to the customer' inlineLabel checked={isSent} onChange={(_, checked) => setIsSent(!!checked)} />
        <Form.Root onLoad={async () => ({ record: invoice })}>
            <Form.Section label='Invoice' layout={{ lg: 1 }}>
                <Form.Field name='invoicenumber'><Form.Cell><Form.Control disabled /></Form.Cell></Form.Field>
                <Form.Field name='customer'><Form.Cell><Form.Control disabled={isSent} /></Form.Cell></Form.Field>
                <Form.Field name='amount'><Form.Cell id='amount'><Form.Control disabled={isSent} /></Form.Cell></Form.Field>
                <Form.Field name='paymentterms'><Form.Cell><Form.Control disabled={isSent} /></Form.Cell></Form.Field>
                <Form.Field name='duedate'><Form.Cell><Form.Control disabled={isSent} /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
    </div>
}
`,Bt=`import dayjs from 'dayjs'
import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

const PAYMENT_TERMS = [
    { Value: 1, Label: 'Net 15', Color: '#107c10' },
    { Value: 2, Label: 'Net 30', Color: '#0078d4' },
    { Value: 3, Label: 'Net 60', Color: '#ca5010' },
]

export const invoice = createMemoryRecord({
    columns: [
        { name: 'invoicenumber', displayName: 'Invoice no.', dataType: DataTypes.SingleLineText },
        { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText },
        { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency },
        { name: 'paymentterms', displayName: 'Payment terms', dataType: DataTypes.OptionSet, metadata: { OptionSet: PAYMENT_TERMS } },
        { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly },
    ],
    data: {
        invoiceid: 'e2c4a9f1-6b3d-4a87-9f05-1d8b7c3e2a64',
        invoicenumber: 'INV-2026-0412',
        customer: 'Tailspin Toys',
        amount: 12480,
        paymentterms: 2,
        duedate: dayjs().add(30, 'day').format('YYYY-MM-DD'),
    },
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'invoicenumber' },
})
`,Ut=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { Text } from '@fluentui/react'
import { account } from './account'

const GridExample = () => {
    const [isDirty, setIsDirty] = React.useState(false)
    const [lastSave, setLastSave] = React.useState('none yet')

    return <div>
        <Form.Root
            onLoad={async () => ({ record: account })}
            onDirtyStateChanged={setIsDirty}
            onBeforeSave={() => setLastSave('saving…')}
            onAfterSave={({ success }) => setLastSave(success ? 'saved' : 'refused')}>
            <Form.Ribbon />
            <Form.Notifications />
            <Form.Section label='Account' layout={{ lg: 1 }}>
                <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='creditlimit'><Form.Cell id='creditlimit'><Form.Control /></Form.Cell></Form.Field>
                <Form.Field name='description'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            </Form.Section>
        </Form.Root>
        <Text block styles={{ root: { marginTop: 12 } }}>Unsaved changes: {isDirty ? 'yes' : 'no'}</Text>
        <Text block>Last save: {lastSave}</Text>
    </div>
}
`,Ht=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'
import type { IRecord } from '@talxis/base-controls/data'

//stands in for your API
const save = async (record: IRecord) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
    if (Number(record.getValue('creditlimit')) > 50000) {
        return {
            recordId: record.getRecordId(),
            success: false,
            fields,
            errors: [{ fieldName: 'creditlimit', message: 'A credit limit over 50,000 needs approval from finance.' }],
        }
    }
    return { recordId: record.getRecordId(), success: true, fields }
}

export const account = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency, metadata: { MinValue: 0 } },
        { name: 'description', displayName: 'Notes', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '5b7e0c94-2f6a-4d1e-b83c-9e4a7d2f0c51',
        name: 'Northwind Traders',
        creditlimit: 25000,
        description: 'Pays on time. Orders peak before Christmas.',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    save,
})
`,zt=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { contact } from './contact'

const validateMobile = (mobile: string | null) => mobile && !mobile.startsWith('+')
    ? { error: true, errorMessage: 'Start with the country code, such as +420.' }
    : null

const GridExample = () => {
    const [mobileValidation, setMobileValidation] = React.useState(validateMobile(contact.getValue('mobilephone')))

    const onFieldValueChanged = (name: string, value: string | null) => {
        if (name === 'mobilephone') {
            setMobileValidation(validateMobile(value))
        }
    }

    return <Form.Root onLoad={async () => ({ record: contact })} onFieldValueChanged={onFieldValueChanged}>
        <Form.Ribbon />
        <Form.Notifications />
        <Form.Section label='Contact' layout={{ lg: 1 }}>
            <Form.Field name='fullname'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='emailaddress1'><Form.Cell id='email'><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='mobilephone' validation={mobileValidation}><Form.Cell id='mobilephone'><Form.Control /></Form.Cell></Form.Field>
            {/* 3 is Recommended: a blue mark that never stops a save */}
            <Form.Field name='jobtitle' requiredLevel={3}><Form.Cell><Form.Control /></Form.Cell></Form.Field>
            <Form.Field name='postalcode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
        </Form.Section>
    </Form.Root>
}
`,Wt=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

//RequiredLevel 2 makes the column required wherever it is edited
export const contact = createMemoryRecord({
    columns: [
        { name: 'fullname', displayName: 'Full name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail, metadata: { RequiredLevel: 2 } },
        { name: 'mobilephone', displayName: 'Mobile', dataType: DataTypes.SingleLinePhone },
        { name: 'jobtitle', displayName: 'Job title', dataType: DataTypes.SingleLineText },
        { name: 'postalcode', displayName: 'Postal code', dataType: DataTypes.SingleLineText, metadata: { MaxLength: 6 } },
    ],
    data: {
        contactid: 'c7e19a52-3d8b-4b6f-8e20-5a9d1f4c6b73',
        fullname: 'Jana Nováková',
        emailaddress1: null,
        mobilephone: '602 123 456',
        jobtitle: null,
        postalcode: '110 00',
    },
    metadata: { PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' },
})
`,jt=`import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createEditingModule, DatasetControl, useDataProvider } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

const SaveStatus = () => {
    const provider = useDataProvider()
    const [status, setStatus] = React.useState('Every change is saved as soon as it is made')

    React.useEffect(() => {
        const removers = [
            provider.addEventListener('onBeforeRecordSaved', employee => setStatus(\`Saving \${employee.getValue('name')}…\`)),
            provider.addEventListener('onAfterRecordSaved', result => setStatus(result.success ? \`Saved \${provider.getRecordsMap()[result.recordId].getValue('name')}\` : 'The last change could not be saved')),
        ]
        return () => removers.forEach(remove => remove())
    }, [provider])

    return <Text>{status}</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createEmployeesProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <SaveStatus />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,Kt=`import { DataTypes, IColumn, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/base-controls/data'

export const EMPLOYEE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { OptionSet: [
        { Value: 1, Label: 'Sales', Color: '#0078d4' },
        { Value: 2, Label: 'Engineering', Color: '#8764b8' },
        { Value: 3, Label: 'Support', Color: '#038387' },
        { Value: 4, Label: 'Finance', Color: '#c19c00' },
    ] } },
    { name: 'location', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'holiday', displayName: 'Holiday left (days)', dataType: DataTypes.WholeNone, visualSizeFactor: 150 },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 210 },
]

export const EMPLOYEES = [
    { employeeid: 'e1', name: 'Anna Novak', role: 'Account manager', department: 1, location: 'Prague', holiday: 12, email: 'anna.novak@contoso.example' },
    { employeeid: 'e2', name: 'Ben Carter', role: 'Account manager', department: 1, location: 'London', holiday: 4, email: 'ben.carter@contoso.example' },
    { employeeid: 'e3', name: 'Chloé Martin', role: 'Frontend developer', department: 2, location: 'Paris', holiday: 18, email: 'chloe.martin@contoso.example' },
    { employeeid: 'e4', name: 'David Kim', role: 'Backend developer', department: 2, location: 'Prague', holiday: 9, email: 'david.kim@contoso.example' },
    { employeeid: 'e5', name: 'Eva Svobodová', role: 'Engineering manager', department: 2, location: 'Brno', holiday: 21, email: 'eva.svobodova@contoso.example' },
    { employeeid: 'e6', name: 'Farid Haddad', role: 'Support specialist', department: 3, location: 'London', holiday: 7, email: 'farid.haddad@contoso.example' },
    { employeeid: 'e7', name: 'Greta Lund', role: 'Support lead', department: 3, location: 'Stockholm', holiday: 15, email: 'greta.lund@contoso.example' },
    { employeeid: 'e8', name: 'Hugo Weber', role: 'Controller', department: 4, location: 'Vienna', holiday: 11, email: 'hugo.weber@contoso.example' },
    { employeeid: 'e9', name: 'Ines Costa', role: 'Accountant', department: 4, location: 'Lisbon', holiday: 3, email: 'ines.costa@contoso.example' },
]

//stands in for your API, which takes a moment to save
class EmployeesProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        await new Promise(resolve => setTimeout(resolve, 1500))
        return super.onRecordSave(record)
    }
}

export const createEmployeesProvider = () => new EmployeesProvider({
    dataSource: EMPLOYEES,
    metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee', QuickFindColumns: ['name', 'role', 'location'] },
    columns: EMPLOYEE_COLUMNS,
})
`,Yt=`import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const WON = 4
const LOST = 5

//the editing module loads after onSetup
const onSetup = (grid: IGrid) => grid.modules.observe('editing', editing => editing.locks.hooks.row.add((result, { record }) => {
    const stage = Number(record.getValue('stage'))
    if (stage === WON || stage === LOST) {
        result.isLocked = true
    }
}))

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,$t=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 145 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
        { Value: 5, Label: 'Lost', Color: '#a4262c' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 115 },
    { name: 'probability', displayName: 'Probability (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 125 },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'recurring', displayName: 'Recurring', dataType: DataTypes.TwoOptions, visualSizeFactor: 95, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
    { name: 'contact', displayName: 'Contact', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 185 },
]

export const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 48000, probability: 70, closedate: '2026-12-18', recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, probability: 45, closedate: '2027-01-15', recurring: true, contact: 'it@fabrikam.example' },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 1, value: 31000, probability: 20, closedate: '2027-02-27', recurring: false, contact: 'ops@northwind.example' },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 4, value: 22000, probability: 100, closedate: '2026-11-20', recurring: true, contact: 'finance@litware.example' },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding', owner: 'Anna Novak', stage: 2, value: 9500, probability: 45, closedate: '2027-01-08', recurring: false, contact: 'hr@tailspin.example' },
    { dealid: 'd6', name: 'Woodgrove: Analytics pilot', owner: 'Ben Carter', stage: 5, value: 56000, probability: 0, closedate: '2026-11-04', recurring: false, contact: 'cio@woodgrove.example' },
    { dealid: 'd7', name: 'Proseware: CRM rollout', owner: 'Chloé Martin', stage: 3, value: 41000, probability: 70, closedate: '2026-12-30', recurring: true, contact: 'sales@proseware.example' },
    { dealid: 'd8', name: 'Alpine Ski House: Renewal', owner: 'David Kim', stage: 1, value: 7000, probability: 20, closedate: '2027-03-12', recurring: true, contact: 'office@alpineski.example' },
    { dealid: 'd9', name: 'Wide World: Staff training', owner: 'Anna Novak', stage: 4, value: 15500, probability: 100, closedate: '2026-11-28', recurring: false, contact: 'learning@wideworld.example' },
    { dealid: 'd10', name: 'Adventure Works: Migration', owner: 'Ben Carter', stage: 2, value: 27500, probability: 45, closedate: '2027-02-05', recurring: false, contact: 'it@adventure-works.example' },
    { dealid: 'd11', name: 'Contoso: Analytics add-on', owner: 'Chloé Martin', stage: 1, value: 18000, probability: 20, closedate: null, recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd12', name: 'Fabrikam: Licence upgrade', owner: 'David Kim', stage: 3, value: 34500, probability: 70, closedate: '2027-01-22', recurring: true, contact: 'it@fabrikam.example' },
]

export const createDealsProvider = () => new MemoryDataProvider({
    dataSource: DEALS,
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: DEAL_COLUMNS,
})
`,qt=`import React from 'react'
import { Grid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createExpensesProvider } from './expenses'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createExpensesProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Qt=`import { DataTypes, IColumn, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/base-controls/data'

export const EXPENSE_COLUMNS: IColumn[] = [
    { name: 'description', displayName: 'Expense', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'employee', displayName: 'Employee', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Travel', Color: '#0078d4' },
        { Value: 2, Label: 'Hotel', Color: '#8764b8' },
        { Value: 3, Label: 'Meals', Color: '#ca5010' },
        { Value: 4, Label: 'Software', Color: '#038387' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 110 },
    { name: 'date', displayName: 'Date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const EXPENSES = [
    { expenseid: 'x1', description: 'Train to Vienna', employee: 'Anna Novak', category: 1, amount: 89, date: '2026-11-18' },
    { expenseid: 'x2', description: 'Hotel in Vienna, 2 nights', employee: 'Anna Novak', category: 2, amount: 640, date: '2026-11-19' },
    { expenseid: 'x3', description: 'Client dinner', employee: 'Ben Carter', category: 3, amount: 142, date: '2026-11-21' },
    { expenseid: 'x4', description: 'Design tool licence', employee: 'Chloé Martin', category: 4, amount: 54, date: '2026-11-24' },
    { expenseid: 'x5', description: 'Taxi to the airport', employee: 'David Kim', category: 1, amount: 46, date: '2026-11-26' },
    { expenseid: 'x6', description: 'Team lunch', employee: 'Ben Carter', category: 3, amount: 138, date: '2026-11-27' },
]

const MEAL_LIMIT = 150
const HOTEL_NIGHT_LIMIT = 250

//stands in for your API, which checks each claim against the expense policy
class ExpensesProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        await new Promise(resolve => setTimeout(resolve, 600))
        const amount = Number(record.getValue('amount'))
        const category = Number(record.getValue('category'))
        if (category === 3 && amount > MEAL_LIMIT) {
            return { recordId: record.getRecordId(), success: false, fields: [], errors: [{ fieldName: 'amount', message: \`Meals are paid up to \${record.getDataProvider().getFormatting().formatCurrency(MEAL_LIMIT, 2)}. Ask your manager to approve the rest.\` }] }
        }
        if (category === 2 && amount > HOTEL_NIGHT_LIMIT * 2) {
            return { recordId: record.getRecordId(), success: false, fields: [], errors: [{ message: 'Hotels over $250 a night need a booking made through the travel desk.' }] }
        }
        return super.onRecordSave(record)
    }
}

export const createExpensesProvider = () => new ExpensesProvider({
    dataSource: EXPENSES,
    metadata: { PrimaryIdAttribute: 'expenseid', PrimaryNameAttribute: 'description', LogicalName: 'expense' },
    columns: EXPENSE_COLUMNS,
})
`,Xt=`import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const WON = 4
const LOST = 5

const onSetup = (grid: IGrid) => grid.validation.hooks.result.add((result, { record, columnName }) => {
    if (columnName !== 'probability') {
        return
    }
    const stage = Number(record.getValue('stage'))
    const probability = Number(record.getValue('probability'))
    if (stage === WON && probability !== 100) {
        result.error = true
        result.errorMessage = 'A won deal has a probability of 100%.'
    }
    if (stage === LOST && probability !== 0) {
        result.error = true
        result.errorMessage = 'A lost deal has a probability of 0%.'
    }
})

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Jt=`import { DataTypes, IColumn, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/base-controls/data'

export const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 145 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
        { Value: 5, Label: 'Lost', Color: '#a4262c' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 115 },
    { name: 'probability', displayName: 'Probability (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 125, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'recurring', displayName: 'Recurring', dataType: DataTypes.TwoOptions, visualSizeFactor: 95, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
    { name: 'contact', displayName: 'Contact', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 185 },
]

export const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 48000, probability: 70, closedate: '2026-12-18', recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, probability: 45, closedate: '2027-01-15', recurring: true, contact: 'it@fabrikam.example' },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 1, value: 31000, probability: 20, closedate: '2027-02-27', recurring: false, contact: 'ops@northwind.example' },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 4, value: 22000, probability: 100, closedate: '2026-11-20', recurring: true, contact: 'finance@litware.example' },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding', owner: 'Anna Novak', stage: 2, value: 9500, probability: 45, closedate: '2027-01-08', recurring: false, contact: 'hr@tailspin.example' },
    { dealid: 'd6', name: 'Woodgrove: Analytics pilot', owner: 'Ben Carter', stage: 5, value: 56000, probability: 0, closedate: '2026-11-04', recurring: false, contact: 'cio@woodgrove.example' },
    { dealid: 'd7', name: 'Proseware: CRM rollout', owner: 'Chloé Martin', stage: 3, value: 41000, probability: 70, closedate: '2026-12-30', recurring: true, contact: 'sales@proseware.example' },
    { dealid: 'd8', name: 'Alpine Ski House: Renewal', owner: 'David Kim', stage: 1, value: 7000, probability: 20, closedate: '2027-03-12', recurring: true, contact: 'office@alpineski.example' },
    { dealid: 'd9', name: 'Wide World: Staff training', owner: 'Anna Novak', stage: 4, value: 15500, probability: 100, closedate: '2026-11-28', recurring: false, contact: 'learning@wideworld.example' },
    { dealid: 'd10', name: 'Adventure Works: Migration', owner: 'Ben Carter', stage: 2, value: 27500, probability: 45, closedate: '2027-02-05', recurring: false, contact: 'it@adventure-works.example' },
    { dealid: 'd11', name: 'Contoso: Analytics add-on', owner: 'Chloé Martin', stage: 1, value: 18000, probability: 20, closedate: null, recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd12', name: 'Fabrikam: Licence upgrade', owner: 'David Kim', stage: 3, value: 34500, probability: 70, closedate: '2027-01-22', recurring: true, contact: 'it@fabrikam.example' },
]

//stands in for your API
class DealsProvider extends MemoryDataProvider {
    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        await new Promise(resolve => setTimeout(resolve, 800))
        return super.onRecordSave(record)
    }
}

export const createDealsProvider = () => new DealsProvider({
    dataSource: DEALS,
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: DEAL_COLUMNS,
})
`,Zt=`import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { createShipmentsProvider } from './shipments'

const IN_TRANSIT = 1
const DELIVERED = 2
const HEAVY_KG = 20

const onSetup = (grid: IGrid) => {
    const cells = grid.cells
    const fields = grid.fields
    cells.hooks.theme.add((builder, { columnName, row, value }) => {
        if (row === 'record' && columnName === 'weight' && Number(value) > HEAVY_KG) {
            builder.tint('#ca5010')
        }
    })
    cells.hooks.commands.add((result, { record, columnName, row }) => {
        if (row === 'record' && columnName === 'status' && Number(record.getValue('status')) === IN_TRANSIT) {
            result.commands.push({
                key: 'delivered',
                text: 'Mark as delivered',
                iconName: 'CheckMark',
                iconOnly: true,
                title: 'Mark as delivered',
                onExecute: () => fields.get(record, 'status').setValue(DELIVERED),
            })
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createShipmentsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule({ enableAutoSave: true })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,ea=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const SHIPMENT_COLUMNS: IColumn[] = [
    { name: 'tracking', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 130 },
    { name: 'destination', displayName: 'Destination', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'carrier', displayName: 'Carrier', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'DHL', Color: '#c19c00' },
        { Value: 2, Label: 'UPS', Color: '#8e562e' },
        { Value: 3, Label: 'FedEx', Color: '#5c2e91' },
    ] } },
    { name: 'weight', displayName: 'Weight (kg)', dataType: DataTypes.Decimal, visualSizeFactor: 110, metadata: { Precision: 1 } },
    { name: 'shipped', displayName: 'Shipped', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'In transit', Color: '#0078d4' },
        { Value: 2, Label: 'Delivered', Color: '#107c10' },
        { Value: 3, Label: 'Delayed', Color: '#d13438' },
    ] } },
]

export const SHIPMENTS = [
    { shipmentid: 's1', tracking: 'SHP-10482', destination: 'Berlin', carrier: 1, weight: 12.5, shipped: '2026-12-01', status: 1 },
    { shipmentid: 's2', tracking: 'SHP-10483', destination: 'Vienna', carrier: 2, weight: 4.2, shipped: '2026-11-28', status: 2 },
    { shipmentid: 's3', tracking: 'SHP-10484', destination: 'Prague', carrier: 1, weight: 31, shipped: '2026-11-29', status: 3 },
    { shipmentid: 's4', tracking: 'SHP-10485', destination: 'Warsaw', carrier: 3, weight: 8.7, shipped: '2026-12-02', status: 1 },
    { shipmentid: 's5', tracking: 'SHP-10486', destination: 'Budapest', carrier: 2, weight: 19.4, shipped: '2026-11-26', status: 2 },
    { shipmentid: 's6', tracking: 'SHP-10487', destination: 'Munich', carrier: 3, weight: 2.1, shipped: '2026-12-03', status: 1 },
    { shipmentid: 's7', tracking: 'SHP-10488', destination: 'Bratislava', carrier: 1, weight: 15.8, shipped: '2026-11-30', status: 3 },
    { shipmentid: 's8', tracking: 'SHP-10489', destination: 'Zurich', carrier: 2, weight: 6.6, shipped: '2026-12-02', status: 1 },
]

export const createShipmentsProvider = () => new MemoryDataProvider({
    dataSource: SHIPMENTS,
    metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'tracking', LogicalName: 'shipment' },
    columns: SHIPMENT_COLUMNS,
})
`,ta=`import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGridCellRendererComponents, IGrid } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const probabilityCell: IGridCellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => defaultRender({
            ...props,
            components: {
                ...props.components,
                onRenderText: text => <Grid.Ui.ValueRenderer.Text {...text} text={text.isPlaceholder ? text.text : \`\${text.text} %\`} />,
            },
        }),
    },
}

const onSetup = (grid: IGrid) => grid.columns.hooks.definitions.add(columnDefs => {
    const probability = columnDefs.find(columnDef => columnDef.colId === 'probability')
    if (probability) {
        probability.cellRendererParams = { ...probability.cellRendererParams, components: probabilityCell }
    }
})

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,aa=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 145 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
        { Value: 5, Label: 'Lost', Color: '#a4262c' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 115 },
    { name: 'probability', displayName: 'Probability', dataType: DataTypes.WholeNone, visualSizeFactor: 125, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'recurring', displayName: 'Recurring', dataType: DataTypes.TwoOptions, visualSizeFactor: 95, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
    { name: 'contact', displayName: 'Contact', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 185 },
]

export const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 48000, probability: 70, closedate: '2026-12-18', recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, probability: 45, closedate: '2027-01-15', recurring: true, contact: 'it@fabrikam.example' },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 1, value: 31000, probability: 20, closedate: '2027-02-27', recurring: false, contact: 'ops@northwind.example' },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 4, value: 22000, probability: 100, closedate: '2026-11-20', recurring: true, contact: 'finance@litware.example' },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding', owner: 'Anna Novak', stage: 2, value: 9500, probability: 45, closedate: '2027-01-08', recurring: false, contact: 'hr@tailspin.example' },
    { dealid: 'd6', name: 'Woodgrove: Analytics pilot', owner: 'Ben Carter', stage: 5, value: 56000, probability: 0, closedate: '2026-11-04', recurring: false, contact: 'cio@woodgrove.example' },
    { dealid: 'd7', name: 'Proseware: CRM rollout', owner: 'Chloé Martin', stage: 3, value: 41000, probability: 70, closedate: '2026-12-30', recurring: true, contact: 'sales@proseware.example' },
    { dealid: 'd8', name: 'Alpine Ski House: Renewal', owner: 'David Kim', stage: 1, value: 7000, probability: 20, closedate: '2027-03-12', recurring: true, contact: 'office@alpineski.example' },
    { dealid: 'd9', name: 'Wide World: Staff training', owner: 'Anna Novak', stage: 4, value: 15500, probability: 100, closedate: '2026-11-28', recurring: false, contact: 'learning@wideworld.example' },
    { dealid: 'd10', name: 'Adventure Works: Migration', owner: 'Ben Carter', stage: 2, value: 27500, probability: 45, closedate: '2027-02-05', recurring: false, contact: 'it@adventure-works.example' },
    { dealid: 'd11', name: 'Contoso: Analytics add-on', owner: 'Chloé Martin', stage: 1, value: 18000, probability: 20, closedate: null, recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd12', name: 'Fabrikam: Licence upgrade', owner: 'David Kim', stage: 3, value: 34500, probability: 70, closedate: '2027-01-22', recurring: true, contact: 'it@fabrikam.example' },
]

export const createDealsProvider = () => new MemoryDataProvider({
    dataSource: DEALS,
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: DEAL_COLUMNS,
})
`,na=`import React from 'react'
import dayjs from 'dayjs'
import { createEditingModule, DatasetControl, Grid, IGrid, IGridCellParams, useGridCell } from '@talxis/base-controls'
import { createInvoicesProvider } from './invoices'

const PAID = 3

const describe = (days: number) => {
    if (days === 0) {
        return 'Due today'
    }
    const count = Math.abs(days) === 1 ? '1 day' : \`\${Math.abs(days)} days\`
    return days < 0 ? \`\${count} overdue\` : \`In \${count}\`
}

const DueIn = () => {
    const invoice = useGridCell().getRecord()
    const due = invoice.getValue('due')
    if (!due || Number(invoice.getValue('status')) === PAID) {
        return <Grid.Ui.ValueRenderer value={{ type: 'placeholder', text: '---' }} alignment='right' />
    }
    const days = dayjs(due).startOf('day').diff(dayjs().startOf('day'), 'day')
    const suffixIcon = days < 0 ? { iconName: 'Warning', title: 'Overdue' } : undefined
    return <Grid.Ui.ValueRenderer value={{ type: 'text', text: describe(days) }} alignment='right' suffixIcon={suffixIcon} />
}

const DueInCell = (props: IGridCellParams) => <Grid.Cell.Root {...props}>
    <Grid.Cell.Loading>
        <Grid.Cell.Control>
            <DueIn />
        </Grid.Cell.Control>
    </Grid.Cell.Loading>
</Grid.Cell.Root>

const onSetup = (grid: IGrid) => {
    const columns = grid.columns
    columns.hooks.definitions.add(columnDefs => {
        const dueIn = columns.createUnboundColDef({ colId: 'duein', headerName: 'Due in', initialWidth: 140, cellRenderer: DueInCell, context: { alignment: 'right' } })
        columnDefs.splice(columnDefs.findIndex(columnDef => columnDef.colId === 'due') + 1, 0, dueIn)
    })
    //not a provider column, so it is redrawn when what it reads changes
    grid.services.observe('gridApi', () => grid.provider.addEventListener('onRecordColumnValueChanged', (_invoice, columnName) => {
        if (columnName === 'due' || columnName === 'status') {
            grid.cells.render({ columnNames: ['duein'] })
        }
    }))
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createInvoicesProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,oa=`import dayjs from 'dayjs'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const inDays = (days: number) => dayjs().add(days, 'day').format('YYYY-MM-DD')

export const INVOICE_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Draft', Color: '#605e5c' },
        { Value: 2, Label: 'Sent', Color: '#0078d4' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 120, metadata: { MinValue: 0, MaxValue: 30 } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const INVOICES = [
    { invoiceid: 'i1', number: 'INV-2041', customer: 'Contoso', status: 2, amount: 12400, discount: 10, due: inDays(-3) },
    { invoiceid: 'i2', number: 'INV-2042', customer: 'Fabrikam', status: 1, amount: 3150, discount: 15, due: inDays(12) },
    { invoiceid: 'i3', number: 'INV-2043', customer: 'Northwind Traders', status: 3, amount: 8900, discount: 0, due: inDays(-10) },
    { invoiceid: 'i4', number: 'INV-2044', customer: 'Litware', status: 2, amount: 21500, discount: 15, due: inDays(0) },
    { invoiceid: 'i5', number: 'INV-2045', customer: 'Tailspin Toys', status: 1, amount: 1780, discount: 5, due: inDays(21) },
    { invoiceid: 'i6', number: 'INV-2046', customer: 'Woodgrove Bank', status: 3, amount: 46000, discount: 20, due: inDays(-14) },
    { invoiceid: 'i7', number: 'INV-2047', customer: 'Proseware', status: 2, amount: 6300, discount: 0, due: inDays(5) },
    { invoiceid: 'i8', number: 'INV-2048', customer: 'Alpine Ski House', status: 1, amount: 2450, discount: 10, due: inDays(30) },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
    columns: INVOICE_COLUMNS,
})
`,ra=`import React from 'react'
import { Icon } from '@fluentui/react'
import { Grid, createSortingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { createProductsProvider } from './products'

const STOCK_COLUMNS = ['stock', 'reorder', 'delivery']

const CATEGORIES = [
    { key: 'paper', text: 'Only paper', value: '1' },
    { key: 'writing', text: 'Only writing', value: '2' },
    { key: 'desk', text: 'Only desk', value: '3' },
    { key: 'tech', text: 'Only tech', value: '4' },
]

const onSetup = (grid: IGrid) => {
    const provider = grid.provider
    const headers = grid.columns.headers
    const showCategory = (value: string | null) => {
        provider.setFiltering(value ? { filterOperator: Type.And.Value, conditions: [{ attributeName: 'category', conditionOperator: Operators.Equal.Value, value }] } : null)
        provider.refresh()
    }
    const getShownCategory = () => provider.getFiltering()?.conditions.find(condition => condition.attributeName === 'category')?.value

    headers.hooks.theme.add((builder, header) => {
        if (STOCK_COLUMNS.includes(header.getColumn()?.name ?? '')) {
            builder.tint('#038387')
        }
    })
    headers.hooks.adornments.add((adornments, header) => {
        if (header.getColumn()?.name === 'reorder') {
            adornments.push({ key: 'help', placement: 'suffix', title: 'restocked below this', onRender: () => <Icon iconName='Info' /> })
        }
    })
    headers.hooks.menuSections.add((sections, header) => {
        if (header.getColumn()?.name !== 'category') {
            return
        }
        const shown = getShownCategory()
        sections.push({
            key: 'show',
            title: 'Show',
            commands: [
                ...CATEGORIES.map(category => ({ key: category.key, text: category.text, checked: shown === category.value, onExecute: () => showCategory(category.value) })),
                { key: 'all', text: 'Every category', checked: !shown, onExecute: () => showCategory(null) },
            ],
        })
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createProductsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createSortingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,sa=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const PRODUCT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 200 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Paper', Color: '#0078d4' },
        { Value: 2, Label: 'Writing', Color: '#8764b8' },
        { Value: 3, Label: 'Desk', Color: '#c19c00' },
        { Value: 4, Label: 'Tech', Color: '#038387' },
    ] } },
    { name: 'price', displayName: 'Unit price', dataType: DataTypes.Currency, visualSizeFactor: 105 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 95 },
    { name: 'reorder', displayName: 'Reorder at', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'delivery', displayName: 'Next delivery', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
]

export const PRODUCTS = [
    { productid: 'p1', name: 'A4 copy paper, 500 sheets', category: 1, price: 5.49, stock: 420, reorder: 150, delivery: '2027-01-11' },
    { productid: 'p2', name: 'Recycled notebook', category: 1, price: 3.2, stock: 96, reorder: 60, delivery: '2027-01-18' },
    { productid: 'p3', name: 'Gel pen, black', category: 2, price: 1.15, stock: 1250, reorder: 400, delivery: '2027-01-11' },
    { productid: 'p4', name: 'Highlighter set', category: 2, price: 4.8, stock: 75, reorder: 80, delivery: '2027-01-25' },
    { productid: 'p5', name: 'Desk organiser', category: 3, price: 18.9, stock: 32, reorder: 20, delivery: '2027-02-01' },
    { productid: 'p6', name: 'Stapler, heavy duty', category: 3, price: 24.5, stock: 14, reorder: 15, delivery: '2027-01-25' },
    { productid: 'p7', name: 'Wireless mouse', category: 4, price: 19.99, stock: 58, reorder: 30, delivery: '2027-02-08' },
    { productid: 'p8', name: 'USB-C charger', category: 4, price: 29, stock: 21, reorder: 25, delivery: '2027-02-08' },
]

export const createProductsProvider = () => new MemoryDataProvider({
    dataSource: PRODUCTS,
    metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product' },
    columns: PRODUCT_COLUMNS,
})
`,ia=`import React from 'react'
import { createEditingModule, DatasetControl, Grid, IGrid } from '@talxis/base-controls'
import { ProgressCell } from './ProgressCell'
import { createProjectsProvider } from './projects'

const STEP = 10

const onSetup = (grid: IGrid) => {
    const fields = grid.fields
    grid.columns.hooks.definitions.add(columnDefs => {
        const progress = columnDefs.find(columnDef => columnDef.colId === 'progress')
        if (progress) {
            progress.cellRenderer = ProgressCell
            progress.context = { ...progress.context, alignment: 'left' }
        }
    })
    grid.cells.hooks.commands.add((result, { record, columnName, row }) => {
        if (row === 'record' && columnName === 'progress' && Number(record.getValue('progress')) < 100) {
            result.commands.push({
                key: 'step',
                text: \`Add \${STEP} %\`,
                iconName: 'Add',
                iconOnly: true,
                title: \`Add \${STEP} %\`,
                onExecute: () => fields.get(record, 'progress').setValue(Math.min(Number(record.getValue('progress')) + STEP, 100)),
            })
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createProjectsProvider() })} height='420px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,la=`import React from 'react'
import { Grid, IGridValueRenderer, useGridCell, useGridField, usePcfContext } from '@talxis/base-controls'
import { ProgressMeter, ProgressMeterLevel } from './ProgressMeter'
import { AT_RISK, BLOCKED } from './projects'

const getLevel = (health: number): ProgressMeterLevel => {
    switch (health) {
        case BLOCKED:
            return 'blocked'
        case AT_RISK:
            return 'atRisk'
        default:
            return 'onTrack'
    }
}

const Progress = () => {
    const percent = Number(useGridField()?.getValue() ?? 0)
    const health = Number(useGridCell().getRecord().getValue('health'))
    const { formatting } = usePcfContext()
    return <ProgressMeter percent={percent} level={getLevel(health)} text={formatting.formatPercent(percent / 100, 0)} />
}

//the editor stays the default number input
const onRenderControl = (props: IGridValueRenderer, defaultRender: (props: IGridValueRenderer) => JSX.Element | null) => props.parameters.CellType.raw === 'editor' ? defaultRender(props) : <Progress />

export const ProgressCell = (props: React.ComponentProps<typeof Grid.Cell.Renderer>) => <Grid.Cell.Field record={props.data} name={props.colDef!.colId!}>
    <Grid.Cell.Renderer {...props} components={{ ...props.components, columnControl: { onRender: onRenderControl } }} />
</Grid.Cell.Field>
`,da=`import React from 'react'
import { css, Icon } from '@fluentui/react'
import { useTheme } from '@talxis/base-controls'
import { getProgressMeterStyles } from './styles'

export type ProgressMeterLevel = 'onTrack' | 'atRisk' | 'blocked'

export interface IProgressMeterProps {
    /** From 0 to 100; a value past 100 fills the meter. */
    percent: number
    level: ProgressMeterLevel
    text: string
}

const SEGMENTS = 10

export const ProgressMeter = (props: IProgressMeterProps) => {
    const theme = useTheme()
    const styles = React.useMemo(() => getProgressMeterStyles(theme, props.level), [theme, props.level])
    const filled = Math.round(Math.min(Math.max(props.percent, 0), 100) / 100 * SEGMENTS)

    return <div className={styles.root}>
        <div className={styles.segments}>
            {Array.from({ length: SEGMENTS }, (_, index) => <span key={index} className={css(styles.segment, index < filled && styles.filled)} />)}
        </div>
        <span className={styles.text}>{props.text}</span>
        {props.percent === 100 && <Icon iconName='CompletedSolid' className={styles.done} />}
    </div>
}
`,ca=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const ON_TRACK = 1
export const AT_RISK = 2
export const BLOCKED = 3

export const PROJECT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Project', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'lead', displayName: 'Lead', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'health', displayName: 'Health', dataType: DataTypes.OptionSet, visualSizeFactor: 115, metadata: { OptionSet: [
        { Value: ON_TRACK, Label: 'On track', Color: '#107c10' },
        { Value: AT_RISK, Label: 'At risk', Color: '#ca5010' },
        { Value: BLOCKED, Label: 'Blocked', Color: '#a4262c' },
    ] } },
    { name: 'progress', displayName: 'Progress', dataType: DataTypes.WholeNone, visualSizeFactor: 210, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'budget', displayName: 'Budget', dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

export const PROJECTS = [
    { projectid: 'p1', name: 'Mobile banking app', lead: 'Anna Novak', health: ON_TRACK, progress: 80, due: '2027-01-29', budget: 240000 },
    { projectid: 'p2', name: 'Payroll migration', lead: 'Ben Carter', health: AT_RISK, progress: 40, due: '2026-12-18', budget: 96000 },
    { projectid: 'p3', name: 'Customer portal', lead: 'Chloé Martin', health: ON_TRACK, progress: 100, due: '2026-11-30', budget: 132000 },
    { projectid: 'p4', name: 'Data warehouse', lead: 'David Kim', health: BLOCKED, progress: 20, due: '2027-03-12', budget: 310000 },
    { projectid: 'p5', name: 'Warehouse scanners', lead: 'Eva Horák', health: ON_TRACK, progress: 60, due: '2027-02-05', budget: 54000 },
    { projectid: 'p6', name: 'Intranet redesign', lead: 'Anna Novak', health: AT_RISK, progress: 70, due: '2026-12-22', budget: 38000 },
    { projectid: 'p7', name: 'Security audit', lead: 'Ben Carter', health: ON_TRACK, progress: 30, due: '2027-01-15', budget: 27500 },
    { projectid: 'p8', name: 'Chatbot pilot', lead: 'Chloé Martin', health: BLOCKED, progress: 10, due: '2027-02-26', budget: 45000 },
]

export const createProjectsProvider = () => new MemoryDataProvider({
    dataSource: PROJECTS,
    metadata: { PrimaryIdAttribute: 'projectid', PrimaryNameAttribute: 'name', LogicalName: 'project' },
    columns: PROJECT_COLUMNS,
})
`,ma=`import { ITheme, mergeStyleSets } from '@fluentui/react'
import type { ProgressMeterLevel } from './ProgressMeter'

const getLevelColor = (theme: ITheme, level: ProgressMeterLevel) => {
    switch (level) {
        case 'blocked':
            return theme.semanticColors.errorIcon
        case 'atRisk':
            return theme.semanticColors.severeWarningIcon
        default:
            return theme.semanticColors.successIcon
    }
}

export const getProgressMeterStyles = (theme: ITheme, level: ProgressMeterLevel) => {
    const color = getLevelColor(theme, level)
    return mergeStyleSets({
        root: {
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            minWidth: 0,
        },
        segments: {
            display: 'flex',
            gap: 3,
            padding: 3,
            borderRadius: 6,
            background: theme.palette.neutralLighter,
            flexShrink: 0,
        },
        segment: {
            width: 8,
            height: 16,
            borderRadius: 3,
            background: theme.palette.neutralQuaternaryAlt,
        },
        filled: {
            background: color,
            boxShadow: \`0 0 4px \${color}\`,
        },
        text: {
            fontWeight: 600,
            fontVariantNumeric: 'tabular-nums',
            color,
        },
        done: {
            fontSize: 16,
            color,
        },
    })
}
`,ua=`import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IGrid, useDataProviderEvents } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const CLOSED_STAGES = [4, 5]

const onSetup = (grid: IGrid) => {
    grid.modules.observe('rowSelection', rowSelection => rowSelection.hooks.selectRecords.add((selection, { provider }) => {
        const records = provider.getRecordsMap()
        selection.recordIds = selection.recordIds.filter(id => !CLOSED_STAGES.includes(Number(records[id]?.getValue('stage'))))
    }))
}

const PickedDeals = () => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const count = provider.getSelectedRecordIds().length
    return <Text>{count === 1 ? '1 open deal picked' : \`\${count} open deals picked\`}</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors onSetup={onSetup} modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <PickedDeals />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,pa=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 145 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
        { Value: 5, Label: 'Lost', Color: '#a4262c' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 115 },
    { name: 'probability', displayName: 'Probability (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 125 },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'recurring', displayName: 'Recurring', dataType: DataTypes.TwoOptions, visualSizeFactor: 95, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
    { name: 'contact', displayName: 'Contact', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 185 },
]

export const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 48000, probability: 70, closedate: '2026-12-18', recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, probability: 45, closedate: '2027-01-15', recurring: true, contact: 'it@fabrikam.example' },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 1, value: 31000, probability: 20, closedate: '2027-02-27', recurring: false, contact: 'ops@northwind.example' },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 4, value: 22000, probability: 100, closedate: '2026-11-20', recurring: true, contact: 'finance@litware.example' },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding', owner: 'Anna Novak', stage: 2, value: 9500, probability: 45, closedate: '2027-01-08', recurring: false, contact: 'hr@tailspin.example' },
    { dealid: 'd6', name: 'Woodgrove: Analytics pilot', owner: 'Ben Carter', stage: 5, value: 56000, probability: 0, closedate: '2026-11-04', recurring: false, contact: 'cio@woodgrove.example' },
    { dealid: 'd7', name: 'Proseware: CRM rollout', owner: 'Chloé Martin', stage: 3, value: 41000, probability: 70, closedate: '2026-12-30', recurring: true, contact: 'sales@proseware.example' },
    { dealid: 'd8', name: 'Alpine Ski House: Renewal', owner: 'David Kim', stage: 1, value: 7000, probability: 20, closedate: '2027-03-12', recurring: true, contact: 'office@alpineski.example' },
    { dealid: 'd9', name: 'Wide World: Staff training', owner: 'Anna Novak', stage: 4, value: 15500, probability: 100, closedate: '2026-11-28', recurring: false, contact: 'learning@wideworld.example' },
    { dealid: 'd10', name: 'Adventure Works: Migration', owner: 'Ben Carter', stage: 2, value: 27500, probability: 45, closedate: '2027-02-05', recurring: false, contact: 'it@adventure-works.example' },
    { dealid: 'd11', name: 'Contoso: Analytics add-on', owner: 'Chloé Martin', stage: 1, value: 18000, probability: 20, closedate: null, recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd12', name: 'Fabrikam: Licence upgrade', owner: 'David Kim', stage: 3, value: 34500, probability: 70, closedate: '2027-01-22', recurring: true, contact: 'it@fabrikam.example' },
]

export const createDealsProvider = () => new MemoryDataProvider({
    dataSource: DEALS,
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: DEAL_COLUMNS,
})
`,ya=`import React from 'react'
import { Grid, DatasetControl, IGrid } from '@talxis/base-controls'
import { createSalesProvider } from './sales'

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        columnDefs.find(colDef => colDef.colId === 'store')!.pinned = 'left'
        columnDefs.find(colDef => colDef.colId === 'total')!.pinned = 'right'
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createSalesProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide onSetup={onSetup} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,ga=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const SALES_COLUMNS: IColumn[] = [
    { name: 'store', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    ...MONTHS.map((month, index) => ({ name: month, displayName: MONTH_NAMES[index], dataType: DataTypes.Currency, visualSizeFactor: 130 })),
    { name: 'total', displayName: 'Year', dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

const STORES = [
    { name: 'Old Town Roastery', base: 38000 },
    { name: 'Riverside Kiosk', base: 9000 },
    { name: 'Central Station', base: 51000 },
    { name: 'Harbour Front', base: 27000 },
    { name: 'University Corner', base: 19000 },
    { name: 'Airport Gate B', base: 44000 },
]

//a summer peak and a December rush
const SEASON = [0.8, 0.78, 0.9, 0.96, 1.05, 1.15, 1.22, 1.18, 1, 0.95, 1.02, 1.3]

export const SALES = STORES.map((store, row) => {
    const months = Object.fromEntries(MONTHS.map((month, index) => [month, Math.round(store.base * SEASON[index] * (1 + ((row * 7 + index * 3) % 9 - 4) / 100))]))
    return { salesid: \`m\${row + 1}\`, store: store.name, ...months, total: Object.values(months).reduce((sum, value) => sum + value, 0) }
})

export const createSalesProvider = () => new MemoryDataProvider({
    dataSource: SALES,
    metadata: { PrimaryIdAttribute: 'salesid', PrimaryNameAttribute: 'store', LogicalName: 'storesales' },
    columns: SALES_COLUMNS,
})
`,ha=`import React from 'react'
import { IPersonaStyleProps, IPersonaStyles, Persona, PersonaSize } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControlStore, useDataProviderEvents } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

const getPersonaStyles = ({ theme }: IPersonaStyleProps): Partial<IPersonaStyles> => ({
    secondaryText: { color: theme.semanticColors.bodyText },
    tertiaryText: { color: theme.semanticColors.bodyText },
})

const EmployeeCard = () => {
    const provider = useDataProviderEvents(['onRecordsSelected', 'onNewDataLoaded'])
    const employee = provider.getRecordsMap()[provider.getSelectedRecordIds()[0]]
    if (!employee) {
        return <Persona text='Pick someone' secondaryText='Their card shows here' size={PersonaSize.size48} styles={getPersonaStyles} />
    }
    return <Persona
        text={employee.getFormattedValue('name') ?? ''}
        secondaryText={\`\${employee.getFormattedValue('role')}, \${employee.getFormattedValue('location')}\`}
        tertiaryText={employee.getFormattedValue('email') ?? ''}
        size={PersonaSize.size72}
        styles={getPersonaStyles}
    />
}

const loadEmployees = async (): Promise<IDatasetControlStore> => {
    const provider = createEmployeesProvider()
    provider.setSelectedRecordIds(['e3'])
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadEmployees}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'single' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <EmployeeCard />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,ka=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const EMPLOYEE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { OptionSet: [
        { Value: 1, Label: 'Sales', Color: '#0078d4' },
        { Value: 2, Label: 'Engineering', Color: '#8764b8' },
        { Value: 3, Label: 'Support', Color: '#038387' },
        { Value: 4, Label: 'Finance', Color: '#c19c00' },
    ] } },
    { name: 'location', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'holiday', displayName: 'Holiday left (days)', dataType: DataTypes.WholeNone, visualSizeFactor: 150 },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 210 },
]

export const EMPLOYEES = [
    { employeeid: 'e1', name: 'Anna Novak', role: 'Account manager', department: 1, location: 'Prague', holiday: 12, email: 'anna.novak@contoso.example' },
    { employeeid: 'e2', name: 'Ben Carter', role: 'Account manager', department: 1, location: 'London', holiday: 4, email: 'ben.carter@contoso.example' },
    { employeeid: 'e3', name: 'Chloé Martin', role: 'Frontend developer', department: 2, location: 'Paris', holiday: 18, email: 'chloe.martin@contoso.example' },
    { employeeid: 'e4', name: 'David Kim', role: 'Backend developer', department: 2, location: 'Prague', holiday: 9, email: 'david.kim@contoso.example' },
    { employeeid: 'e5', name: 'Eva Svobodová', role: 'Engineering manager', department: 2, location: 'Brno', holiday: 21, email: 'eva.svobodova@contoso.example' },
    { employeeid: 'e6', name: 'Farid Haddad', role: 'Support specialist', department: 3, location: 'London', holiday: 7, email: 'farid.haddad@contoso.example' },
    { employeeid: 'e7', name: 'Greta Lund', role: 'Support lead', department: 3, location: 'Stockholm', holiday: 15, email: 'greta.lund@contoso.example' },
    { employeeid: 'e8', name: 'Hugo Weber', role: 'Controller', department: 4, location: 'Vienna', holiday: 11, email: 'hugo.weber@contoso.example' },
    { employeeid: 'e9', name: 'Ines Costa', role: 'Accountant', department: 4, location: 'Lisbon', holiday: 3, email: 'ines.costa@contoso.example' },
]

export const createEmployeesProvider = () => new MemoryDataProvider({
    dataSource: EMPLOYEES,
    metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee', QuickFindColumns: ['name', 'role', 'location'] },
    columns: EMPLOYEE_COLUMNS,
})
`,ba=`import React from 'react'
import { Grid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createReviewsProvider } from './reviews'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createReviewsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Sa=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const REVIEW_COLUMNS: IColumn[] = [
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 150 },
    { name: 'product', displayName: 'Product', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'rating', displayName: 'Rating', dataType: DataTypes.OptionSet, visualSizeFactor: 100, metadata: { OptionSet: [
        { Value: 1, Label: '★', Color: '#d13438' },
        { Value: 2, Label: '★★', Color: '#ca5010' },
        { Value: 3, Label: '★★★', Color: '#c19c00' },
        { Value: 4, Label: '★★★★', Color: '#498205' },
        { Value: 5, Label: '★★★★★', Color: '#107c10' },
    ] } },
    { name: 'comment', displayName: 'Review', dataType: DataTypes.Multiple, visualSizeFactor: 420 },
    { name: 'date', displayName: 'Posted', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const REVIEWS = [
    { reviewid: 'r1', customer: 'Marta Kowalska', product: 'Espresso machine', rating: 5, date: '2026-11-30', comment: 'Arrived two days early and was easy to set up. The milk frother is quiet, and the coffee tastes as good as in our local café. The descaling reminder is a nice touch. I would buy it again without a second thought.' },
    { reviewid: 'r2', customer: 'Tom Hughes', product: 'Burr grinder', rating: 3, date: '2026-11-28', comment: 'Grinds evenly, but it is loud.' },
    { reviewid: 'r3', customer: 'Lucie Dvořáková', product: 'Cold brew jar', rating: 4, date: '2026-11-27', comment: 'Makes a litre at a time and fits in the fridge door. The filter is fiddly to clean, so I soak it overnight.' },
    { reviewid: 'r4', customer: 'Jonas Becker', product: 'Espresso machine', rating: 1, date: '2026-11-25', comment: 'The steam wand stopped working after a week. Support answered quickly and sent a replacement, but I had to pack the old one myself and take it to the post office, and the courier missed the first pickup.' },
    { reviewid: 'r5', customer: 'Sofia Rossi', product: 'Travel mug', rating: 5, date: '2026-11-22', comment: 'Keeps coffee hot all morning.' },
    { reviewid: 'r6', customer: 'Pierre Laurent', product: 'Burr grinder', rating: 4, date: '2026-11-20', comment: 'A clear step up from a blade grinder. Twelve settings is enough for espresso and filter.' },
]

export const createReviewsProvider = () => new MemoryDataProvider({
    dataSource: REVIEWS,
    metadata: { PrimaryIdAttribute: 'reviewid', PrimaryNameAttribute: 'customer', LogicalName: 'review' },
    columns: REVIEW_COLUMNS,
})
`,fa=`import React from 'react'
import { Grid, createAggregationModule, createGroupingModule, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { createOrdersProvider } from './orders'

const loadOrders = async (): Promise<IDatasetControlStore> => {
    const provider = createOrdersProvider()
    provider.grouping.addGroupBy({ columnName: 'country', alias: 'country_group' })
    provider.aggregation.addAggregation({ columnName: 'amount', alias: 'amount_sum', aggregationFunction: 'sum' })
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadOrders}>
    <DatasetControl.Body>
        <Grid.ServerSide enableOptionSetColors modules={[createGroupingModule(), createAggregationModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,va=`import { DataTypes, GetDataEvent, IColumn, IRetrievedData, MemoryDataProvider } from '@talxis/base-controls/data'

const COUNTRIES = ['Austria', 'Belgium', 'Czechia', 'Denmark', 'France', 'Germany', 'Hungary', 'Italy', 'Netherlands', 'Poland', 'Spain', 'Sweden']
const CUSTOMERS = ['Contoso', 'Fabrikam', 'Northwind', 'Litware', 'Tailspin Toys', 'Woodgrove', 'Proseware', 'Alpine Ski House', 'Wide World Importers', 'Adventure Works']
const ORDER_COUNT = 20000
const SERVER_DELAY = 500

export const ORDER_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Open', Color: '#0078d4' },
        { Value: 2, Label: 'Shipped', Color: '#c19c00' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'orderdate', displayName: 'Ordered on', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
]

//the same orders on every load
const createOrders = () => {
    let seed = 7
    const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    return Array.from({ length: ORDER_COUNT }, (_, index) => ({
        orderid: \`o\${index + 1}\`,
        number: \`SO-\${String(index + 1).padStart(5, '0')}\`,
        country: COUNTRIES[Math.floor(next() * COUNTRIES.length)],
        customer: CUSTOMERS[Math.floor(next() * CUSTOMERS.length)],
        status: 1 + Math.floor(next() * 3),
        amount: Math.round(next() * 4000 + 50),
        orderdate: new Date(2026, 0, 1 + Math.floor(next() * 330)).toISOString().slice(0, 10),
    }))
}

export const ORDERS = createOrders()

//stands in for your API: every page, group and total is a request that takes a moment
class OrdersServer extends MemoryDataProvider {
    public async getDataAsync(pageNumber: number, pageSize: number, previousPageNumber: number, event: GetDataEvent): Promise<IRetrievedData> {
        await new Promise(resolve => setTimeout(resolve, SERVER_DELAY))
        return super.getDataAsync(pageNumber, pageSize, previousPageNumber, event)
    }
}

export const createOrdersProvider = () => new OrdersServer({
    dataSource: ORDERS,
    metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'salesorder', QuickFindColumns: ['number', 'customer'] },
    columns: ORDER_COLUMNS,
    pageSize: 50,
})
`,Ca=`import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createFilteringModule, createSortingModule, DatasetControl, useDataProviderEvents, usePcfContext } from '@talxis/base-controls'
import { createOrdersProvider } from './orders'

const LastRequest = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onLoading'])
    const { formatting } = usePcfContext()
    if (provider.isLoading()) {
        return <Text>Asking the server…</Text>
    }
    const getLabel = (columnName: string) => provider.getColumnsMap()[columnName]?.displayName ?? columnName
    const sorting = provider.getSorting().map(sort => \`\${getLabel(sort.name)} \${sort.sortDirection === 1 ? 'descending' : 'ascending'}\`)
    const filters = provider.getFiltering()?.conditions.map(condition => getLabel(condition.attributeName)) ?? []
    const search = provider.getSearchQuery()
    const parts = [
        \`page \${provider.getPaging().pageNumber} of \${formatting.formatInteger(provider.getPaging().totalResultCount)} orders\`,
        sorting.length > 0 ? \`sorted by \${sorting.join(', ')}\` : '',
        filters.length > 0 ? \`filtered by \${filters.join(', ')}\` : '',
        search ? \`searching for "\${search}"\` : '',
    ]
    return <Text>Last asked for {parts.filter(part => part).join(', ')}</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createOrdersProvider() })} height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <LastRequest />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,Ta=`import { DataTypes, GetDataEvent, IColumn, IRetrievedData, MemoryDataProvider } from '@talxis/base-controls/data'

const COUNTRIES = ['Austria', 'Belgium', 'Czechia', 'Denmark', 'France', 'Germany', 'Hungary', 'Italy', 'Netherlands', 'Poland', 'Spain', 'Sweden']
const CUSTOMERS = ['Contoso', 'Fabrikam', 'Northwind', 'Litware', 'Tailspin Toys', 'Woodgrove', 'Proseware', 'Alpine Ski House', 'Wide World Importers', 'Adventure Works']
const ORDER_COUNT = 20000
const SERVER_DELAY = 500

export const ORDER_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Open', Color: '#0078d4' },
        { Value: 2, Label: 'Shipped', Color: '#c19c00' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'orderdate', displayName: 'Ordered on', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
]

//the same orders on every load
const createOrders = () => {
    let seed = 7
    const next = () => (seed = (seed * 16807) % 2147483647) / 2147483647
    return Array.from({ length: ORDER_COUNT }, (_, index) => ({
        orderid: \`o\${index + 1}\`,
        number: \`SO-\${String(index + 1).padStart(5, '0')}\`,
        country: COUNTRIES[Math.floor(next() * COUNTRIES.length)],
        customer: CUSTOMERS[Math.floor(next() * CUSTOMERS.length)],
        status: 1 + Math.floor(next() * 3),
        amount: Math.round(next() * 4000 + 50),
        orderdate: new Date(2026, 0, 1 + Math.floor(next() * 330)).toISOString().slice(0, 10),
    }))
}

export const ORDERS = createOrders()

//stands in for your API: every page, group and total is a request that takes a moment
class OrdersServer extends MemoryDataProvider {
    public async getDataAsync(pageNumber: number, pageSize: number, previousPageNumber: number, event: GetDataEvent): Promise<IRetrievedData> {
        await new Promise(resolve => setTimeout(resolve, SERVER_DELAY))
        return super.getDataAsync(pageNumber, pageSize, previousPageNumber, event)
    }
}

export const createOrdersProvider = () => new OrdersServer({
    dataSource: ORDERS,
    metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'salesorder', QuickFindColumns: ['number', 'customer'] },
    columns: ORDER_COLUMNS,
    pageSize: 50,
})
`,xa=`import React from 'react'
import { Grid, createAggregationModule, createGroupingModule, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { createEmployeesProvider } from './employees'

//grouping and totals are set on the provider before it loads
const loadEmployees = async (): Promise<IDatasetControlStore> => {
    const provider = createEmployeesProvider()
    provider.grouping.addGroupBy({ columnName: 'department', alias: 'department_group' })
    provider.aggregation.addAggregation({ columnName: 'holiday', alias: 'holiday_sum', aggregationFunction: 'sum' })
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadEmployees}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createGroupingModule({ defaultExpandedLevel: 0 }), createAggregationModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,wa=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const EMPLOYEE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, visualSizeFactor: 130, metadata: { OptionSet: [
        { Value: 1, Label: 'Sales', Color: '#0078d4' },
        { Value: 2, Label: 'Engineering', Color: '#8764b8' },
        { Value: 3, Label: 'Support', Color: '#038387' },
        { Value: 4, Label: 'Finance', Color: '#c19c00' },
    ] } },
    { name: 'location', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'holiday', displayName: 'Holiday left (days)', dataType: DataTypes.WholeNone, visualSizeFactor: 150 },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 210 },
]

export const EMPLOYEES = [
    { employeeid: 'e1', name: 'Anna Novak', role: 'Account manager', department: 1, location: 'Prague', holiday: 12, email: 'anna.novak@contoso.example' },
    { employeeid: 'e2', name: 'Ben Carter', role: 'Account manager', department: 1, location: 'London', holiday: 4, email: 'ben.carter@contoso.example' },
    { employeeid: 'e3', name: 'Chloé Martin', role: 'Frontend developer', department: 2, location: 'Paris', holiday: 18, email: 'chloe.martin@contoso.example' },
    { employeeid: 'e4', name: 'David Kim', role: 'Backend developer', department: 2, location: 'Prague', holiday: 9, email: 'david.kim@contoso.example' },
    { employeeid: 'e5', name: 'Eva Svobodová', role: 'Engineering manager', department: 2, location: 'Brno', holiday: 21, email: 'eva.svobodova@contoso.example' },
    { employeeid: 'e6', name: 'Farid Haddad', role: 'Support specialist', department: 3, location: 'London', holiday: 7, email: 'farid.haddad@contoso.example' },
    { employeeid: 'e7', name: 'Greta Lund', role: 'Support lead', department: 3, location: 'Stockholm', holiday: 15, email: 'greta.lund@contoso.example' },
    { employeeid: 'e8', name: 'Hugo Weber', role: 'Controller', department: 4, location: 'Vienna', holiday: 11, email: 'hugo.weber@contoso.example' },
    { employeeid: 'e9', name: 'Ines Costa', role: 'Accountant', department: 4, location: 'Lisbon', holiday: 3, email: 'ines.costa@contoso.example' },
]

export const createEmployeesProvider = () => new MemoryDataProvider({
    dataSource: EMPLOYEES,
    metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee', QuickFindColumns: ['name', 'role', 'location'] },
    columns: EMPLOYEE_COLUMNS,
})
`,Da=`import React from 'react'
import { Grid, createFilteringModule, createSortingModule, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { createInvoicesProvider } from './invoices'

const PAID = 3
const ASCENDING = 0

//set before the provider loads, so the first page comes sorted and filtered
const loadInvoices = async (): Promise<IDatasetControlStore> => {
    const provider = createInvoicesProvider()
    provider.setSorting([{ name: 'due', sortDirection: ASCENDING }])
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.NotIn.Value, value: [String(PAID)] }] })
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadInvoices}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,_a=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const INVOICE_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Draft', Color: '#605e5c' },
        { Value: 2, Label: 'Sent', Color: '#0078d4' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 120, metadata: { MinValue: 0, MaxValue: 30 } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const INVOICES = [
    { invoiceid: 'i1', number: 'INV-2041', customer: 'Contoso', status: 2, amount: 12400, discount: 10, due: '2026-12-15' },
    { invoiceid: 'i2', number: 'INV-2042', customer: 'Fabrikam', status: 1, amount: 3150, discount: 15, due: '2027-01-05' },
    { invoiceid: 'i3', number: 'INV-2043', customer: 'Northwind Traders', status: 3, amount: 8900, discount: 0, due: '2026-11-30' },
    { invoiceid: 'i4', number: 'INV-2044', customer: 'Litware', status: 2, amount: 21500, discount: 15, due: '2026-12-20' },
    { invoiceid: 'i5', number: 'INV-2045', customer: 'Tailspin Toys', status: 1, amount: 1780, discount: 5, due: '2027-01-12' },
    { invoiceid: 'i6', number: 'INV-2046', customer: 'Woodgrove Bank', status: 3, amount: 46000, discount: 20, due: '2026-11-25' },
    { invoiceid: 'i7', number: 'INV-2047', customer: 'Proseware', status: 2, amount: 6300, discount: 0, due: '2026-12-28' },
    { invoiceid: 'i8', number: 'INV-2048', customer: 'Alpine Ski House', status: 1, amount: 2450, discount: 10, due: '2027-01-19' },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
    columns: INVOICE_COLUMNS,
})
`,Ra=`import React from 'react'
import { Grid, createFilteringModule, createSortingModule, DatasetControl } from '@talxis/base-controls'
import { createDealsProvider } from './deals'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createDealsProvider() })}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createSortingModule(), createFilteringModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Ia=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 145 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
        { Value: 5, Label: 'Lost', Color: '#a4262c' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 115 },
    { name: 'probability', displayName: 'Probability (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 125 },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'recurring', displayName: 'Recurring', dataType: DataTypes.TwoOptions, visualSizeFactor: 95, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
    { name: 'contact', displayName: 'Contact', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 185 },
]

export const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 48000, probability: 70, closedate: '2026-12-18', recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, probability: 45, closedate: '2027-01-15', recurring: true, contact: 'it@fabrikam.example' },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 1, value: 31000, probability: 20, closedate: '2027-02-27', recurring: false, contact: 'ops@northwind.example' },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 4, value: 22000, probability: 100, closedate: '2026-11-20', recurring: true, contact: 'finance@litware.example' },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding', owner: 'Anna Novak', stage: 2, value: 9500, probability: 45, closedate: '2027-01-08', recurring: false, contact: 'hr@tailspin.example' },
    { dealid: 'd6', name: 'Woodgrove: Analytics pilot', owner: 'Ben Carter', stage: 5, value: 56000, probability: 0, closedate: '2026-11-04', recurring: false, contact: 'cio@woodgrove.example' },
    { dealid: 'd7', name: 'Proseware: CRM rollout', owner: 'Chloé Martin', stage: 3, value: 41000, probability: 70, closedate: '2026-12-30', recurring: true, contact: 'sales@proseware.example' },
    { dealid: 'd8', name: 'Alpine Ski House: Renewal', owner: 'David Kim', stage: 1, value: 7000, probability: 20, closedate: '2027-03-12', recurring: true, contact: 'office@alpineski.example' },
    { dealid: 'd9', name: 'Wide World: Staff training', owner: 'Anna Novak', stage: 4, value: 15500, probability: 100, closedate: '2026-11-28', recurring: false, contact: 'learning@wideworld.example' },
    { dealid: 'd10', name: 'Adventure Works: Migration', owner: 'Ben Carter', stage: 2, value: 27500, probability: 45, closedate: '2027-02-05', recurring: false, contact: 'it@adventure-works.example' },
    { dealid: 'd11', name: 'Contoso: Analytics add-on', owner: 'Chloé Martin', stage: 1, value: 18000, probability: 20, closedate: null, recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd12', name: 'Fabrikam: Licence upgrade', owner: 'David Kim', stage: 3, value: 34500, probability: 70, closedate: '2027-01-22', recurring: true, contact: 'it@fabrikam.example' },
]

export const createDealsProvider = () => new MemoryDataProvider({
    dataSource: DEALS,
    metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    columns: DEAL_COLUMNS,
})
`,Na=`import React from 'react'
import { TextField } from '@fluentui/react'
import { Grid, createCellSelectionModule, createClipboardModule, DatasetControl } from '@talxis/base-controls'
import { createSalesProvider } from './sales'

const PasteBox = () => {
    const [text, setText] = React.useState('')
    return <TextField label='Paste here to see what you copied' multiline rows={3} value={text} onChange={(_, value) => setText(value ?? '')} />
}

const GridExample = () => <>
    <DatasetControl.Root onLoad={async () => ({ provider: createSalesProvider() })}>
        <DatasetControl.Body>
            <Grid.ClientSide modules={[createCellSelectionModule(), createClipboardModule({ copyHeadersToClipboard: true })]} />
        </DatasetControl.Body>
    </DatasetControl.Root>
    <PasteBox />
</>
`,Ea=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const MONTHS = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec']
const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

export const SALES_COLUMNS: IColumn[] = [
    { name: 'store', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    ...MONTHS.map((month, index) => ({ name: month, displayName: MONTH_NAMES[index], dataType: DataTypes.Currency, visualSizeFactor: 105 })),
    { name: 'total', displayName: 'Year', dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

const STORES = [
    { name: 'Old Town Roastery', base: 38000 },
    { name: 'Riverside Kiosk', base: 9000 },
    { name: 'Central Station', base: 51000 },
    { name: 'Harbour Front', base: 27000 },
    { name: 'University Corner', base: 19000 },
    { name: 'Airport Gate B', base: 44000 },
]

//a summer peak and a December rush
const SEASON = [0.8, 0.78, 0.9, 0.96, 1.05, 1.15, 1.22, 1.18, 1, 0.95, 1.02, 1.3]

export const SALES = STORES.map((store, row) => {
    const months = Object.fromEntries(MONTHS.map((month, index) => [month, Math.round(store.base * SEASON[index] * (1 + ((row * 7 + index * 3) % 9 - 4) / 100))]))
    return { salesid: \`m\${row + 1}\`, store: store.name, ...months, total: Object.values(months).reduce((sum, value) => sum + value, 0) }
})

export const createSalesProvider = () => new MemoryDataProvider({
    dataSource: SALES,
    metadata: { PrimaryIdAttribute: 'salesid', PrimaryNameAttribute: 'store', LogicalName: 'storesales' },
    columns: SALES_COLUMNS,
})
`,Pa=`import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createCellSelectionModule, createClipboardModule, createEditingModule, DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { createRotaProvider, ROTA_DAYS } from './rota'

const HOURS_NEEDED = 120

const PlannedHours = () => {
    const provider = useDataProviderEvents(['onRecordColumnValueChanged'])
    const planned = provider.getRecords().reduce((sum, barista) => sum + ROTA_DAYS.reduce((hours, day) => hours + Number(barista.getValue(day) ?? 0), 0), 0)
    const verdict = planned >= HOURS_NEEDED ? 'the week is covered' : \`\${HOURS_NEEDED - planned} hours short\`
    return <Text>{planned} of the {HOURS_NEEDED} hours the shop needs: {verdict}</Text>
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createRotaProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide
            modules={[createEditingModule(), createCellSelectionModule({ handle: { mode: 'fill' } }), createClipboardModule()]}
        />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <PlannedHours />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,La=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const DAYS = [['mon', 'Mon'], ['tue', 'Tue'], ['wed', 'Wed'], ['thu', 'Thu'], ['fri', 'Fri'], ['sat', 'Sat']]

export const ROTA_DAYS = DAYS.map(([name]) => name)

export const ROTA_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Barista', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    ...DAYS.map(([name, displayName]) => ({ name, displayName: \`\${displayName} (h)\`, dataType: DataTypes.WholeNone, visualSizeFactor: 90, metadata: { MinValue: 0, MaxValue: 12 } })),
]

export const ROTA = [
    { rotaid: 'w1', name: 'Anna Novak', mon: 8, tue: null, wed: null, thu: null, fri: null, sat: null },
    { rotaid: 'w2', name: 'Ben Carter', mon: 6, tue: 6, wed: 8, thu: null, fri: null, sat: null },
    { rotaid: 'w3', name: 'Chloé Martin', mon: 4, tue: 5, wed: 3, thu: null, fri: null, sat: null },
    { rotaid: 'w4', name: 'David Kim', mon: null, tue: null, wed: null, thu: null, fri: null, sat: 8 },
    { rotaid: 'w5', name: 'Eva Svobodová', mon: 8, tue: 8, wed: 8, thu: 8, fri: 8, sat: null },
]

export const createRotaProvider = () => new MemoryDataProvider({
    dataSource: ROTA,
    metadata: { PrimaryIdAttribute: 'rotaid', PrimaryNameAttribute: 'name', LogicalName: 'shift' },
    columns: ROTA_COLUMNS,
})
`,Ma=`import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { createStoresProvider } from './stores'

const IN_CELL_COLUMNS = ['seats', 'sunday', 'delivery']

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        for (const colDef of columnDefs) {
            if (IN_CELL_COLUMNS.includes(colDef.colId!)) {
                colDef.context = { ...colDef.context, oneClickEdit: true }
            }
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createStoresProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Fa=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const STORE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 190 },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 90 },
    { name: 'sunday', displayName: 'Open on Sunday', dataType: DataTypes.TwoOptions, visualSizeFactor: 140, metadata: { OptionSet: [
        { Value: 0, Label: 'Closed', Color: '#8a8886' },
        { Value: 1, Label: 'Open', Color: '#107c10' },
    ] } },
    { name: 'delivery', displayName: 'Delivery', dataType: DataTypes.TwoOptions, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
]

export const STORES = [
    { storeid: 'st1', name: 'Old Town Roastery', city: 'Prague', manager: 'Anna Novak', seats: 42, sunday: true, delivery: true },
    { storeid: 'st2', name: 'Riverside Kiosk', city: 'Vienna', manager: 'Hugo Weber', seats: 8, sunday: false, delivery: false },
    { storeid: 'st3', name: 'Central Station', city: 'Berlin', manager: 'Lena Fischer', seats: 30, sunday: true, delivery: true },
    { storeid: 'st4', name: 'Harbour Front', city: 'Hamburg', manager: 'Jonas Becker', seats: 55, sunday: true, delivery: false },
    { storeid: 'st5', name: 'University Corner', city: 'Brno', manager: 'Eva Svobodová', seats: 24, sunday: false, delivery: true },
    { storeid: 'st6', name: 'Airport Gate B', city: 'Munich', manager: 'Paul Wagner', seats: 16, sunday: true, delivery: false },
]

export const createStoresProvider = () => new MemoryDataProvider({
    dataSource: STORES,
    metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store' },
    columns: STORE_COLUMNS,
})
`,Aa=`import React from 'react'
import { DefaultButton } from '@fluentui/react'
import { Grid, createCellSelectionModule, createClipboardModule, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createProductsProvider } from './products'

const SUPPLIER_UPDATE = [
    ['5.79', '380', '150', '2027-01-14'],
    ['3.45', '120', '60', 'tbc'],
    ['1.25', '1100', '400', '2027-01-21'],
].map(line => line.join('\\t')).join('\\n')

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createProductsProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DefaultButton iconProps={{ iconName: 'Copy' }} text="Copy the supplier's update" onClick={() => navigator.clipboard.writeText(SUPPLIER_UPDATE)} />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide
            enableOptionSetColors
            modules={[createEditingModule(), createCellSelectionModule(), createClipboardModule()]}
        />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Oa=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const PRODUCT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 200 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Paper', Color: '#0078d4' },
        { Value: 2, Label: 'Writing', Color: '#8764b8' },
        { Value: 3, Label: 'Desk', Color: '#c19c00' },
        { Value: 4, Label: 'Tech', Color: '#038387' },
    ] } },
    { name: 'price', displayName: 'Unit price', dataType: DataTypes.Currency, visualSizeFactor: 105 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 95 },
    { name: 'reorder', displayName: 'Reorder at', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'delivery', displayName: 'Next delivery', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
]

export const PRODUCTS = [
    { productid: 'p1', name: 'A4 copy paper, 500 sheets', category: 1, price: 5.49, stock: 420, reorder: 150, delivery: '2027-01-11' },
    { productid: 'p2', name: 'Recycled notebook', category: 1, price: 3.2, stock: 96, reorder: 60, delivery: '2027-01-18' },
    { productid: 'p3', name: 'Gel pen, black', category: 2, price: 1.15, stock: 1250, reorder: 400, delivery: '2027-01-11' },
    { productid: 'p4', name: 'Highlighter set', category: 2, price: 4.8, stock: 75, reorder: 80, delivery: '2027-01-25' },
    { productid: 'p5', name: 'Desk organiser', category: 3, price: 18.9, stock: 32, reorder: 20, delivery: '2027-02-01' },
    { productid: 'p6', name: 'Stapler, heavy duty', category: 3, price: 24.5, stock: 14, reorder: 15, delivery: '2027-01-25' },
    { productid: 'p7', name: 'Wireless mouse', category: 4, price: 19.99, stock: 58, reorder: 30, delivery: '2027-02-08' },
    { productid: 'p8', name: 'USB-C charger', category: 4, price: 29, stock: 21, reorder: 25, delivery: '2027-02-08' },
]

export const createProductsProvider = () => new MemoryDataProvider({
    dataSource: PRODUCTS,
    metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product' },
    columns: PRODUCT_COLUMNS,
})
`,Ga=`import React from 'react'
import { Grid, DatasetControl, IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'
import { DEALS } from './deals'

export const DEAL_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 145 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
        { Value: 5, Label: 'Lost', Color: '#a4262c' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 115 },
    { name: 'probability', displayName: 'Probability (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 125 },
    { name: 'closedate', displayName: 'Close date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'recurring', displayName: 'Recurring', dataType: DataTypes.TwoOptions, visualSizeFactor: 95, metadata: { OptionSet: [
        { Value: 0, Label: 'No', Color: '#8a8886' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] } },
    { name: 'contact', displayName: 'Contact', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 185 },
]

const loadDeals = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({ dataSource: DEALS, metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' }, columns: DEAL_COLUMNS }),
})

const GridExample = () => <DatasetControl.Root onLoad={loadDeals}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Va=`export const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 48000, probability: 70, closedate: '2026-12-18', recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, probability: 45, closedate: '2027-01-15', recurring: true, contact: 'it@fabrikam.example' },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 1, value: 31000, probability: 20, closedate: '2027-02-27', recurring: false, contact: 'ops@northwind.example' },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 4, value: 22000, probability: 100, closedate: '2026-11-20', recurring: true, contact: 'finance@litware.example' },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding', owner: 'Anna Novak', stage: 2, value: 9500, probability: 45, closedate: '2027-01-08', recurring: false, contact: 'hr@tailspin.example' },
    { dealid: 'd6', name: 'Woodgrove: Analytics pilot', owner: 'Ben Carter', stage: 5, value: 56000, probability: 0, closedate: '2026-11-04', recurring: false, contact: 'cio@woodgrove.example' },
    { dealid: 'd7', name: 'Proseware: CRM rollout', owner: 'Chloé Martin', stage: 3, value: 41000, probability: 70, closedate: '2026-12-30', recurring: true, contact: 'sales@proseware.example' },
    { dealid: 'd8', name: 'Alpine Ski House: Renewal', owner: 'David Kim', stage: 1, value: 7000, probability: 20, closedate: '2027-03-12', recurring: true, contact: 'office@alpineski.example' },
    { dealid: 'd9', name: 'Wide World: Staff training', owner: 'Anna Novak', stage: 4, value: 15500, probability: 100, closedate: '2026-11-28', recurring: false, contact: 'learning@wideworld.example' },
    { dealid: 'd10', name: 'Adventure Works: Migration', owner: 'Ben Carter', stage: 2, value: 27500, probability: 45, closedate: '2027-02-05', recurring: false, contact: 'it@adventure-works.example' },
    { dealid: 'd11', name: 'Contoso: Analytics add-on', owner: 'Chloé Martin', stage: 1, value: 18000, probability: 20, closedate: null, recurring: true, contact: 'buyer@contoso.example' },
    { dealid: 'd12', name: 'Fabrikam: Licence upgrade', owner: 'David Kim', stage: 3, value: 34500, probability: 70, closedate: '2027-01-22', recurring: true, contact: 'it@fabrikam.example' },
]
`,Ba=`import React from 'react'
import { Grid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createInvoicesProvider } from './invoices'

const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: createInvoicesProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Ua=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const INVOICE_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Draft', Color: '#605e5c' },
        { Value: 2, Label: 'Sent', Color: '#0078d4' },
        { Value: 3, Label: 'Paid', Color: '#107c10' },
    ] } },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.WholeNone, visualSizeFactor: 120, metadata: { MinValue: 0, MaxValue: 30 } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const INVOICES = [
    { invoiceid: 'i1', number: 'INV-2041', customer: 'Contoso', status: 2, amount: 12400, discount: 10, due: '2026-12-15' },
    { invoiceid: 'i2', number: 'INV-2042', customer: 'Fabrikam', status: 1, amount: 3150, discount: 45, due: '2027-01-05' },
    { invoiceid: 'i3', number: 'INV-2043', customer: 'Northwind Traders', status: 1, amount: 8900, discount: 0, due: '2026-11-30' },
    { invoiceid: 'i4', number: 'INV-2044', customer: 'Litware', status: 2, amount: 21500, discount: 15, due: '2026-12-20' },
    { invoiceid: 'i5', number: 'INV-2045', customer: 'Tailspin Toys', status: 1, amount: 1780, discount: 5, due: '2027-01-12' },
    { invoiceid: 'i6', number: 'INV-2046', customer: 'Woodgrove Bank', status: 3, amount: 46000, discount: 20, due: '2026-11-25' },
    { invoiceid: 'i7', number: 'INV-2047', customer: 'Proseware', status: 2, amount: 6300, discount: 0, due: '2026-12-28' },
    { invoiceid: 'i8', number: 'INV-2048', customer: 'Alpine Ski House', status: 1, amount: 2450, discount: 10, due: '2027-01-19' },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
    columns: INVOICE_COLUMNS,
})
`,Ha=`import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControlStore, useDataProviderEvents, usePcfContext } from '@talxis/base-controls'
import { createShipmentsProvider } from './shipments'

const VAN_LIMIT_KG = 50

const VanLoad = () => {
    const { formatting } = usePcfContext()
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const shipments = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
    const weight = shipments.reduce((sum, shipment) => sum + Number(shipment.getValue('weight')), 0)
    const load = \`\${shipments.length} parcels, \${formatting.formatDecimal(weight, 1)} of the van's \${VAN_LIMIT_KG} kg\`
    return <Text>{weight > VAN_LIMIT_KG ? \`\${load}: too heavy\` : load}</Text>
}

const loadShipments = async (): Promise<IDatasetControlStore> => {
    const provider = createShipmentsProvider()
    provider.setSelectedRecordIds(['s1', 's4'])
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadShipments}>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <VanLoad />
        </DatasetControl.Footer.Start>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,za=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const SHIPMENT_COLUMNS: IColumn[] = [
    { name: 'tracking', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 130 },
    { name: 'destination', displayName: 'Destination', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'carrier', displayName: 'Carrier', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'DHL', Color: '#c19c00' },
        { Value: 2, Label: 'UPS', Color: '#8e562e' },
        { Value: 3, Label: 'FedEx', Color: '#5c2e91' },
    ] } },
    { name: 'weight', displayName: 'Weight (kg)', dataType: DataTypes.Decimal, visualSizeFactor: 110, metadata: { Precision: 1 } },
    { name: 'shipped', displayName: 'Shipped', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'In transit', Color: '#0078d4' },
        { Value: 2, Label: 'Delivered', Color: '#107c10' },
        { Value: 3, Label: 'Delayed', Color: '#d13438' },
    ] } },
]

export const SHIPMENTS = [
    { shipmentid: 's1', tracking: 'SHP-10482', destination: 'Berlin', carrier: 1, weight: 12.5, shipped: '2026-12-01', status: 1 },
    { shipmentid: 's2', tracking: 'SHP-10483', destination: 'Vienna', carrier: 2, weight: 4.2, shipped: '2026-11-28', status: 2 },
    { shipmentid: 's3', tracking: 'SHP-10484', destination: 'Prague', carrier: 1, weight: 31, shipped: '2026-11-29', status: 3 },
    { shipmentid: 's4', tracking: 'SHP-10485', destination: 'Warsaw', carrier: 3, weight: 8.7, shipped: '2026-12-02', status: 1 },
    { shipmentid: 's5', tracking: 'SHP-10486', destination: 'Budapest', carrier: 2, weight: 19.4, shipped: '2026-11-26', status: 2 },
    { shipmentid: 's6', tracking: 'SHP-10487', destination: 'Munich', carrier: 3, weight: 2.1, shipped: '2026-12-03', status: 1 },
    { shipmentid: 's7', tracking: 'SHP-10488', destination: 'Bratislava', carrier: 1, weight: 15.8, shipped: '2026-11-30', status: 3 },
    { shipmentid: 's8', tracking: 'SHP-10489', destination: 'Zurich', carrier: 2, weight: 6.6, shipped: '2026-12-02', status: 1 },
]

export const createShipmentsProvider = () => new MemoryDataProvider({
    dataSource: SHIPMENTS,
    metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'tracking', LogicalName: 'shipment' },
    columns: SHIPMENT_COLUMNS,
})
`,Wa=`import React from 'react'
import { ChoiceGroup, ITheme, Stack, Text } from '@fluentui/react'
import { Grid, App, createIsolatedComponent, DatasetControl, useAppTheme } from '@talxis/base-controls'
import { loadDealsOf } from './deals'
import { FRAME_SCRIPTS } from './frameScripts'
import { getPortal, signIn } from './portal'

const USERS = [{ key: 'Anna Novak', text: 'Anna Novak' }, { key: 'Ben Carter', text: 'Ben Carter' }]

//window is the frame's own window here
const MyDeals = () => {
    const user = getPortal(window)?.user ?? 'Nobody'
    return <DatasetControl.Root onLoad={() => loadDealsOf(user)}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <Text variant='mediumPlus'>{\`Signed in as \${user}\`}</Text>
            </DatasetControl.Header.Start>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Grid.ClientSide />
        </DatasetControl.Body>
    </DatasetControl.Root>
}

const FramedMyDeals = (props: { theme: ITheme }) => <App appTheme={props.theme}><MyDeals /></App>

const IsolatedMyDeals = createIsolatedComponent<{ theme: ITheme }>('my-deals', FramedMyDeals, {
    scripts: FRAME_SCRIPTS,
    prepareWindow: frameWindow => Object.assign(frameWindow, { portal: getPortal(window) }),
})

const GridExample = () => {
    const theme = useAppTheme()
    const [user, setUser] = React.useState(() => signIn('Anna Novak'))

    return <Stack tokens={{ childrenGap: 12 }}>
        <ChoiceGroup label='Signed in to the portal as' options={USERS} selectedKey={user} onChange={(_, option) => setUser(signIn(option!.key))} styles={{ flexContainer: { display: 'flex', gap: 16 } }} />
        {/* prepareWindow runs once per frame */}
        <IsolatedMyDeals key={user} theme={theme} frame={{ title: 'My deals in an isolated frame' }} />
    </Stack>
}
`,ja=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 110 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', value: 48000 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', value: 12500 },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Anna Novak', value: 31000 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'Ben Carter', value: 22000 },
    { dealid: 'd5', name: 'Tailspin: Field service app', owner: 'Ben Carter', value: 56000 },
]

export const loadDealsOf = async (owner: string) => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS.filter(deal => deal.owner === owner),
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name' },
        columns: COLUMNS,
    }),
})
`,Ka=`import { IsolatedFrameScript } from '@talxis/base-controls'

declare const SANDBOX_FRAME_SCRIPTS: IsolatedFrameScript[]

//in your app: your bundle, such as [{ src: '/assets/index.js', type: 'module' }]
export const FRAME_SCRIPTS: IsolatedFrameScript[] = SANDBOX_FRAME_SCRIPTS
`,Ya=`/** What the portal page's own script keeps on its window. */
export interface IPortal {
    user: string
}

type IPortalWindow = Window & { portal?: IPortal }

export const getPortal = (target: Window): IPortal | undefined => (target as IPortalWindow).portal

export const signIn = (user: string): string => {
    (window as IPortalWindow).portal = { user }
    return user
}
`,$a=`import React from 'react'
import { ITheme, Stack, Text, Toggle } from '@fluentui/react'
import { Grid, App, createIsolatedComponent, DatasetControl, useAppTheme } from '@talxis/base-controls'
import { loadDeals } from './deals'
import { FRAME_SCRIPTS } from './frameScripts'
import { PORTAL_CSS } from './portalCss'

const Deals = () => <DatasetControl.Root onLoad={loadDeals}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>

const FramedDeals = (props: { theme: ITheme }) => <App appTheme={props.theme}><Deals /></App>

const IsolatedDeals = createIsolatedComponent<{ theme: ITheme }>('portal-deals', FramedDeals, { scripts: FRAME_SCRIPTS })

const COLUMN = { root: { flex: '1 1 320px', minWidth: 0 } }

const GridExample = () => {
    const theme = useAppTheme()
    const [isPortalCssOn, setIsPortalCssOn] = React.useState(true)

    return <Stack tokens={{ childrenGap: 12 }}>
        <Toggle label='Old portal CSS' inlineLabel checked={isPortalCssOn} onChange={(_, checked) => setIsPortalCssOn(!!checked)} />
        <div className='old-portal'>
            {isPortalCssOn && <style>{PORTAL_CSS}</style>}
            <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
                <Stack.Item styles={COLUMN}>
                    <Text variant='mediumPlus' block>On the page</Text>
                    <Deals />
                </Stack.Item>
                <Stack.Item styles={COLUMN}>
                    <Text variant='mediumPlus' block>In an isolated frame</Text>
                    <IsolatedDeals theme={theme} frame={{ title: 'Deals in an isolated frame' }} />
                </Stack.Item>
            </Stack>
        </div>
    </Stack>
}
`,qa=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 190 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Won', Color: '#107c10' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 110 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', stage: 2, value: 48000 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', stage: 1, value: 12500 },
    { dealid: 'd3', name: 'Northwind: Data migration', stage: 3, value: 31000 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', stage: 2, value: 22000 },
]

export const loadDeals = async () => ({
    provider: new MemoryDataProvider({ dataSource: DEALS, metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name' }, columns: COLUMNS }),
})
`,Qa=`import { IsolatedFrameScript } from '@talxis/base-controls'

declare const SANDBOX_FRAME_SCRIPTS: IsolatedFrameScript[]

//in your app: your bundle, such as [{ src: '/assets/index.js', type: 'module' }]
export const FRAME_SCRIPTS: IsolatedFrameScript[] = SANDBOX_FRAME_SCRIPTS
`,Xa=`export const PORTAL_CSS = \`
.old-portal div, .old-portal span, .old-portal input { font-family: 'Times New Roman', serif; color: #c71585; }
.old-portal button { background: hotpink; border: 3px outset #c71585; border-radius: 0; }
.old-portal input { background: #ffffe0; }
\`
`,Ja=`import React from 'react'
import { ITheme, Stack, Text, Toggle } from '@fluentui/react'
import { Grid, App, createIsolatedComponent, DatasetControl, useAppTheme, useDataProvider, useEventEmitter } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { loadDeals, WON } from './deals'
import { FRAME_SCRIPTS } from './frameScripts'

interface IFramedDealsProps {
    theme: ITheme
    isOpenOnly: boolean
    onCountChanged: (count: number) => void
}

const OPEN_DEALS = { filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator: Operators.DoesNotEqual.Value, value: String(WON) }] }

const OpenDealsFilter = (props: Omit<IFramedDealsProps, 'theme'>) => {
    const provider = useDataProvider()
    useEventEmitter(provider, 'onNewDataLoaded', () => props.onCountChanged(provider.getRecords().length))

    React.useEffect(() => {
        provider.setFiltering(props.isOpenOnly ? OPEN_DEALS : null)
        provider.refresh()
    }, [props.isOpenOnly])

    return null
}

const FramedDeals = (props: IFramedDealsProps) => <App appTheme={props.theme}>
    <DatasetControl.Root onLoad={loadDeals}>
        <OpenDealsFilter isOpenOnly={props.isOpenOnly} onCountChanged={props.onCountChanged} />
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors />
        </DatasetControl.Body>
    </DatasetControl.Root>
</App>

const IsolatedDeals = createIsolatedComponent<IFramedDealsProps>('filtered-deals', FramedDeals, { scripts: FRAME_SCRIPTS })

const GridExample = () => {
    const theme = useAppTheme()
    const [isOpenOnly, setIsOpenOnly] = React.useState(false)
    const [count, setCount] = React.useState<number>()

    return <Stack tokens={{ childrenGap: 12 }}>
        <Toggle label='Open deals only' inlineLabel checked={isOpenOnly} onChange={(_, checked) => setIsOpenOnly(!!checked)} />
        <Text>{count === undefined ? 'The frame is loading.' : \`The frame shows \${count} deals.\`}</Text>
        <IsolatedDeals theme={theme} isOpenOnly={isOpenOnly} onCountChanged={setCount} frame={{ title: 'Deals the page filters' }} />
    </Stack>
}
`,Za=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const WON = 3

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: WON, Label: 'Won', Color: '#107c10' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 110 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', stage: 2, value: 48000 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', stage: 1, value: 12500 },
    { dealid: 'd3', name: 'Northwind: Data migration', stage: WON, value: 31000 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', stage: 2, value: 22000 },
    { dealid: 'd5', name: 'Tailspin: Field service app', stage: WON, value: 56000 },
    { dealid: 'd6', name: 'Woodgrove: Branch kiosks', stage: 1, value: 9800 },
]

export const loadDeals = async () => ({
    provider: new MemoryDataProvider({ dataSource: DEALS, metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name' }, columns: COLUMNS }),
})
`,en=`import { IsolatedFrameScript } from '@talxis/base-controls'

declare const SANDBOX_FRAME_SCRIPTS: IsolatedFrameScript[]

//in your app: your bundle, such as [{ src: '/assets/index.js', type: 'module' }]
export const FRAME_SCRIPTS: IsolatedFrameScript[] = SANDBOX_FRAME_SCRIPTS
`,tn=`import React from 'react'
import { ITheme, mergeStyles, Stack, Text, Toggle } from '@fluentui/react'
import { Grid, App, createIsolatedComponent, DatasetControl, useAppTheme, useDataProvider } from '@talxis/base-controls'
import { Operators, Type } from '@talxis/base-controls/data'
import { loadDeals, WON } from './deals'
import { FRAME_SCRIPTS } from './frameScripts'

interface IFramedDealsProps {
    theme: ITheme
    isWonShown: boolean
    /** Set to \`100%\` in a frame of fixed height. */
    height?: string
}

const FRAME_ROOT_CLASS = mergeStyles({ height: '100%' })

const OPEN_DEALS = { filterOperator: Type.And.Value, conditions: [{ attributeName: 'stage', conditionOperator: Operators.DoesNotEqual.Value, value: String(WON) }] }

const WonDealsFilter = (props: { isWonShown: boolean }) => {
    const provider = useDataProvider()

    React.useEffect(() => {
        provider.setFiltering(props.isWonShown ? null : OPEN_DEALS)
        provider.refresh()
    }, [props.isWonShown])

    return null
}

const FramedDeals = (props: IFramedDealsProps) => <App appTheme={props.theme} className={FRAME_ROOT_CLASS}>
    <DatasetControl.Root onLoad={loadDeals} height={props.height}>
        <WonDealsFilter isWonShown={props.isWonShown} />
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors />
        </DatasetControl.Body>
    </DatasetControl.Root>
</App>

const IsolatedDeals = createIsolatedComponent<IFramedDealsProps>('sized-deals', FramedDeals, { scripts: FRAME_SCRIPTS })

const COLUMN = { root: { flex: '1 1 320px', minWidth: 0 } }

const GridExample = () => {
    const theme = useAppTheme()
    const [isWonShown, setIsWonShown] = React.useState(false)
    const frameClassName = React.useMemo(() => mergeStyles({ outline: \`1px solid \${theme.semanticColors.bodyDivider}\` }), [theme])

    return <Stack tokens={{ childrenGap: 12 }}>
        <Toggle label='Won deals too' inlineLabel checked={isWonShown} onChange={(_, checked) => setIsWonShown(!!checked)} />
        <Stack horizontal wrap verticalAlign='start' tokens={{ childrenGap: 16 }}>
            <Stack.Item styles={COLUMN}>
                <Text variant='mediumPlus' block>Follows its content</Text>
                <IsolatedDeals theme={theme} isWonShown={isWonShown} frame={{ title: 'Deals in a frame that follows its content', className: frameClassName }} />
            </Stack.Item>
            <Stack.Item styles={COLUMN}>
                <Text variant='mediumPlus' block>Fixed at 240 px</Text>
                <IsolatedDeals theme={theme} isWonShown={isWonShown} height='100%' frame={{ title: 'Deals in a frame of fixed height', height: '240px', className: frameClassName }} />
            </Stack.Item>
        </Stack>
    </Stack>
}
`,an=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const WON = 3

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: WON, Label: 'Won', Color: '#107c10' },
    ] } },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 110 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', stage: 2, value: 48000 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', stage: 1, value: 12500 },
    { dealid: 'd3', name: 'Northwind: Data migration', stage: WON, value: 31000 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', stage: 2, value: 22000 },
    { dealid: 'd5', name: 'Tailspin: Field service app', stage: WON, value: 56000 },
    { dealid: 'd6', name: 'Woodgrove: Branch kiosks', stage: 1, value: 9800 },
    { dealid: 'd7', name: 'Adatum: Warehouse scanners', stage: WON, value: 17400 },
    { dealid: 'd8', name: 'Proseware: Partner portal', stage: WON, value: 26500 },
]

export const loadDeals = async () => ({
    provider: new MemoryDataProvider({ dataSource: DEALS, metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name' }, columns: COLUMNS }),
})
`,nn=`import { IsolatedFrameScript } from '@talxis/base-controls'

declare const SANDBOX_FRAME_SCRIPTS: IsolatedFrameScript[]

//in your app: your bundle, such as [{ src: '/assets/index.js', type: 'module' }]
export const FRAME_SCRIPTS: IsolatedFrameScript[] = SANDBOX_FRAME_SCRIPTS
`,on=`import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadStores } from './stores'
import { BUBBLE_PINS } from './SalesBubble'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadStores}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='480px' components={{ marker: { pin: BUBBLE_PINS } }} />
</DatasetControl.Root>
`,rn=`import React from 'react'
import { Map, useMapRecord } from '@talxis/base-controls'
import { useTheme } from '@fluentui/react'

const SalesBubble = () => {
    const sales = Number(useMapRecord().getValue('sales'))
    const theme = useTheme()
    const size = 24 + sales * 14

    return <div style={{
        position: 'absolute',
        left: '50%',
        bottom: 0,
        width: size,
        height: size,
        transform: 'translate(-50%, 50%)',
        borderRadius: '50%',
        border: \`1px solid \${theme.palette.themePrimary}\`,
        background: \`\${theme.palette.themePrimary}33\`,
        pointerEvents: 'none',
    }} />
}

export const BUBBLE_PINS: React.ComponentProps<typeof Map.Ui.Marker>['components'] = {
    onRender: props => <div {...props}><SalesBubble />{props.children}</div>,
}
`,sn=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const STORES = [
    { id: 's1', name: 'Manchester Arndale', city: 'Manchester', sales: 4.2, lat: 53.4831, lng: -2.2400 },
    { id: 's2', name: 'Leeds Trinity', city: 'Leeds', sales: 2.6, lat: 53.7958, lng: -1.5446 },
    { id: 's3', name: 'Birmingham Bullring', city: 'Birmingham', sales: 3.8, lat: 52.4776, lng: -1.8946 },
    { id: 's4', name: 'Bristol Cabot Circus', city: 'Bristol', sales: 2.1, lat: 51.4585, lng: -2.5843 },
    { id: 's5', name: 'Glasgow Buchanan', city: 'Glasgow', sales: 1.4, lat: 55.8628, lng: -4.2518 },
    { id: 's6', name: 'London Covent Garden', city: 'London', sales: 7.9, lat: 51.5117, lng: -0.1240 },
    { id: 's7', name: 'Cardiff St David\\'s', city: 'Cardiff', sales: 1.1, lat: 51.4797, lng: -3.1745 },
]

export const loadStores = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'sales', displayName: 'Sales this year (£m)', dataType: DataTypes.Decimal },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
`,ln=`import React from 'react'
import { ILeaflet, useMap, useMapModule, useMapRecords } from '@talxis/base-controls'
import type { IRecord } from '@talxis/base-controls/data'
import { ActionButton, DefaultButton, Stack } from '@fluentui/react'

export const CityButtons = () => {
    const map = useMap()
    const leaflet = useMapModule('library') as ILeaflet
    const cities = useMapRecords()

    const flyTo = (city: IRecord) => {
        const point = map.getPoint(city)!
        leaflet.getInstance()?.flyTo({ lat: point.latitude, lng: point.longitude }, 11)
    }

    return <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 4, padding: '8px 0 0' }}>
        {cities.map(city => <ActionButton key={city.getRecordId()} iconProps={{ iconName: 'POI' }} text={city.getFormattedValue('name') ?? ''} onClick={() => flyTo(city)} />)}
        <DefaultButton text='Show all' iconProps={{ iconName: 'ZoomToFit' }} onClick={() => map.viewport.fit()} />
    </Stack>
}
`,dn=`import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadCities } from './cities'
import { CityButtons } from './CityButtons'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadCities}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='440px'>
        <CityButtons />
    </Map.Leaflet.Root>
</DatasetControl.Root>
`,cn=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const CITIES = [
    { id: 'prague', name: 'Prague', country: 'Czechia', lat: 50.0755, lng: 14.4378 },
    { id: 'vienna', name: 'Vienna', country: 'Austria', lat: 48.2082, lng: 16.3738 },
    { id: 'berlin', name: 'Berlin', country: 'Germany', lat: 52.52, lng: 13.405 },
    { id: 'warsaw', name: 'Warsaw', country: 'Poland', lat: 52.2297, lng: 21.0122 },
    { id: 'budapest', name: 'Budapest', country: 'Hungary', lat: 47.4979, lng: 19.0402 },
    { id: 'bratislava', name: 'Bratislava', country: 'Slovakia', lat: 48.1486, lng: 17.1077 },
]

export const loadCities = async () => ({
    provider: new MemoryDataProvider({
        dataSource: CITIES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'city' },
        columns: [
            { name: 'name', displayName: 'City', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText },
            //loaded for the pins, kept out of the popup
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
`,mn=`import React from 'react'
import { CircleMarker, Popup } from 'react-leaflet'
import { useTheme } from '@fluentui/react'
import { usePcfContext } from '@talxis/base-controls'
import { DELIVERIES } from './deliveries'

export const DeliveriesLayer = () => {
    const theme = useTheme()
    const { formatting } = usePcfContext()
    return <>
        {DELIVERIES.map(delivery => <CircleMarker
            key={delivery.id}
            center={[delivery.lat, delivery.lng]}
            radius={6 + delivery.total / 30}
            pathOptions={{ color: theme.palette.green, fillColor: theme.palette.green, fillOpacity: 0.5, weight: 2 }}>
            <Popup>{delivery.id}: {delivery.customer}, {formatting.formatCurrency(delivery.total, 2, '£')}</Popup>
        </CircleMarker>)}
    </>
}
`,un=`import React from 'react'
import { DatasetControl, ILeafletComponents, Map } from '@talxis/base-controls'
import { Toggle } from '@fluentui/react'
import { loadStores } from './stores'
import { DeliveriesLayer } from './DeliveriesLayer'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => {
    const [showDeliveries, setShowDeliveries] = React.useState(true)

    const components: ILeafletComponents = {
        map: {
            onRender: props => <Map.Leaflet.Ui.Map.Container {...props}>
                {props.children}
                {showDeliveries && <DeliveriesLayer />}
            </Map.Leaflet.Ui.Map.Container>,
        },
    }

    return <div>
        <Toggle label="Today's deliveries" inlineLabel checked={showDeliveries} onChange={(_, checked) => setShowDeliveries(!!checked)} />
        <DatasetControl.Root onLoad={loadStores}>
            <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='440px' components={components} />
        </DatasetControl.Root>
    </div>
}
`,pn=`export interface IDelivery {
    id: string
    customer: string
    total: number
    lat: number
    lng: number
}

export const DELIVERIES: IDelivery[] = [
    { id: 'D-2081', customer: 'Ancoats Bakehouse', total: 186, lat: 53.4851, lng: -2.2260 },
    { id: 'D-2082', customer: 'Salford Quays Office', total: 342, lat: 53.4720, lng: -2.2950 },
    { id: 'D-2083', customer: 'Didsbury Deli', total: 74, lat: 53.4170, lng: -2.2310 },
    { id: 'D-2084', customer: 'Stockport Library', total: 129, lat: 53.4080, lng: -2.1580 },
    { id: 'D-2085', customer: 'Headingley Café', total: 98, lat: 53.8190, lng: -1.5780 },
    { id: 'D-2086', customer: 'Roundhay Primary', total: 254, lat: 53.8350, lng: -1.4990 },
    { id: 'D-2087', customer: 'Kirkstall Brewery', total: 410, lat: 53.8160, lng: -1.6010 },
    { id: 'D-2088', customer: 'Albert Dock Studio', total: 63, lat: 53.4000, lng: -2.9920 },
    { id: 'D-2089', customer: 'Anfield Gym', total: 157, lat: 53.4310, lng: -2.9610 },
    { id: 'D-2090', customer: 'Bootle Town Hall', total: 221, lat: 53.4460, lng: -2.9910 },
    { id: 'D-2091', customer: 'Kelham Island Works', total: 132, lat: 53.3900, lng: -1.4700 },
    { id: 'D-2092', customer: 'Ecclesall Florist', total: 47, lat: 53.3660, lng: -1.5010 },
]
`,yn=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const STORES = [
    { id: 's1', name: 'Manchester Arndale', city: 'Manchester', lat: 53.4831, lng: -2.2400 },
    { id: 's2', name: 'Leeds Trinity', city: 'Leeds', lat: 53.7958, lng: -1.5446 },
    { id: 's3', name: 'Liverpool One', city: 'Liverpool', lat: 53.4040, lng: -2.9870 },
    { id: 's4', name: 'Sheffield Meadowhall', city: 'Sheffield', lat: 53.4140, lng: -1.4120 },
]

export const loadStores = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
`,gn=`import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadStores } from './stores'
import { InView } from './InView'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadStores}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='420px'>
        <InView />
    </Map.Leaflet.Root>
</DatasetControl.Root>
`,hn=`import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { usePcfContext } from '@talxis/base-controls'
import { useBoundsRecords } from './useBoundsRecords'
import { CURRENCY } from './stores'

export const InView = () => {
    const stores = useBoundsRecords()
    const { formatting } = usePcfContext()
    const sales = stores.reduce((sum, store) => sum + Number(store.getValue('sales')), 0)

    return <Stack tokens={{ childrenGap: 2, padding: '8px 0 0' }}>
        <Text variant='mediumPlus'>In view: {stores.length} {stores.length === 1 ? 'store' : 'stores'}, {formatting.formatCurrency(sales, 0, CURRENCY)} in sales</Text>
        <Text variant='small'>{stores.map(store => store.getFormattedValue('city')).join(', ') || 'Pan the map to a store'}</Text>
    </Stack>
}
`,kn=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

export const CURRENCY = '€'

const STORES = [
    { id: 's1', name: 'Amsterdam Kalverstraat', city: 'Amsterdam', manager: 'Sanne de Vries', sales: 3_400_000, lat: 52.3702, lng: 4.8913 },
    { id: 's2', name: 'Rotterdam Markthal', city: 'Rotterdam', manager: 'Daan Bakker', sales: 2_200_000, lat: 51.9200, lng: 4.4869 },
    { id: 's3', name: 'Utrecht Hoog Catharijne', city: 'Utrecht', manager: 'Lotte Jansen', sales: 2_900_000, lat: 52.0894, lng: 5.1110 },
    { id: 's4', name: 'Antwerp Meir', city: 'Antwerp', manager: 'Wout Peeters', sales: 2_500_000, lat: 51.2181, lng: 4.4085 },
    { id: 's5', name: 'Brussels Galeries', city: 'Brussels', manager: 'Elise Dubois', sales: 3_100_000, lat: 50.8476, lng: 4.3549 },
    { id: 's6', name: 'Ghent Veldstraat', city: 'Ghent', manager: 'Jens Claes', sales: 1_600_000, lat: 51.0517, lng: 3.7230 },
    { id: 's7', name: 'Cologne Schildergasse', city: 'Cologne', manager: 'Lena Fischer', sales: 3_800_000, lat: 50.9364, lng: 6.9528 },
]

export const loadStores = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText },
            { name: 'sales', displayName: 'Sales', dataType: DataTypes.Currency, metadata: { CurrencySymbol: CURRENCY, Precision: 0 } },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
`,bn=`import React from 'react'
import { ILeaflet, useMap, useMapModule, useMapRecords } from '@talxis/base-controls'
import type { IRecord } from '@talxis/base-controls/data'

//the map's records whose pins are in view
export const useBoundsRecords = (): IRecord[] => {
    const map = useMap()
    const leaflet = useMapModule('library') as ILeaflet
    const records = useMapRecords()
    const [instance, setInstance] = React.useState(() => leaflet.getInstance())
    const [bounds, setBounds] = React.useState(() => instance?.getBounds())

    React.useEffect(() => leaflet.events.addEventListener('onInstanceReady', setInstance), [leaflet])

    React.useEffect(() => {
        if (!instance) {
            return
        }
        const onMoveEnd = () => setBounds(instance.getBounds())
        instance.on('moveend', onMoveEnd)
        onMoveEnd()
        return () => {
            instance.off('moveend', onMoveEnd)
        }
    }, [instance])

    return records.filter(record => {
        const point = map.getPoint(record)
        return !!bounds && !!point && bounds.contains([point.latitude, point.longitude])
    })
}
`,Sn=`import React from 'react'
import { Map, Grid, createRowSelectionModule, DatasetControl, IGrid, ILeaflet, IMap } from '@talxis/base-controls'
import { Stack } from '@fluentui/react'
import { loadStores } from './stores'
import { SelectedPin } from './SelectedPin'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => {
    const mapRef = React.useRef<IMap>()

    const onGridSetup = (grid: IGrid) => {
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            const map = mapRef.current
            const point = map?.getPoint(request.record)
            if (map && point) {
                (map.modules.get('library') as ILeaflet).getInstance()?.flyTo({ lat: point.latitude, lng: point.longitude }, 13)
            }
        })
    }

    return <DatasetControl.Root onLoad={loadStores}>
        <DatasetControl.Header>
            <DatasetControl.Header.End>
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Stack horizontal wrap tokens={{ childrenGap: 12 }}>
                <Stack.Item grow styles={{ root: { flexBasis: 340 } }}>
                    <Grid.ClientSide onSetup={onGridSetup} modules={[createRowSelectionModule({ mode: 'multiple' })]} />
                </Stack.Item>
                <Stack.Item grow styles={{ root: { flexBasis: 340 } }}>
                    <Map.Leaflet.Root
                        fieldMapping={FIELD_MAPPING}
                        height='360px'
                        onReady={map => mapRef.current = map}
                        components={{ marker: { pin: { onRenderPin: props => <SelectedPin {...props} /> } } }} />
                </Stack.Item>
            </Stack>
        </DatasetControl.Body>
    </DatasetControl.Root>
}
`,fn=`import React from 'react'
import { Map, useDataProviderEvents, useMapRecord } from '@talxis/base-controls'

//redraws when the selection changes
export const SelectedPin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const isSelected = provider.getSelectedRecordIds().includes(useMapRecord().getRecordId())
    return <Map.Ui.Marker.Pin {...props} color={isSelected ? '#d13438' : undefined} />
}
`,vn=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const STORES = [
    { id: 's1', name: 'Amsterdam Kalverstraat', sales: 3.4, lat: 52.3702, lng: 4.8913 },
    { id: 's2', name: 'Rotterdam Markthal', sales: 2.2, lat: 51.9200, lng: 4.4869 },
    { id: 's3', name: 'Utrecht Hoog Catharijne', sales: 2.9, lat: 52.0894, lng: 5.1110 },
    { id: 's4', name: 'Antwerp Meir', sales: 2.5, lat: 51.2181, lng: 4.4085 },
    { id: 's5', name: 'Brussels Galeries', sales: 3.1, lat: 50.8476, lng: 4.3549 },
    { id: 's6', name: 'Ghent Veldstraat', sales: 1.6, lat: 51.0517, lng: 3.7230 },
    { id: 's7', name: 'Cologne Schildergasse', sales: 3.8, lat: 50.9364, lng: 6.9528 },
]

export const loadStores = async () => {
    const provider = new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 180 },
            { name: 'sales', displayName: 'Sales (€m)', dataType: DataTypes.Decimal, visualSizeFactor: 110 },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    })
    provider.setSelectedRecordIds(['s1', 's4'])
    return { provider }
}
`,Cn=`import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadStores } from './stores'
import { PinLegend, STORE_PINS } from './StorePin'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadStores}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='480px' components={{ marker: { pin: STORE_PINS } }}>
        <PinLegend />
    </Map.Leaflet.Root>
</DatasetControl.Root>
`,Tn=`import React from 'react'
import { Map, useMapRecord, usePcfContext } from '@talxis/base-controls'
import { Icon, Stack, Text } from '@fluentui/react'
import { STATUSES } from './stores'

const FLAGSHIP_SIZE = 500

const getStatusColor = (status: unknown) => STATUSES.find(option => option.Value === Number(status))?.Color

const StorePin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => {
    const store = useMapRecord()
    return <Map.Ui.Marker.Pin {...props} color={getStatusColor(store.getValue('status'))} />
}

//turned back upright inside the turned teardrop
const StoreDot = (props: React.HTMLAttributes<HTMLDivElement>) => Number(useMapRecord().getValue('sizesqm')) >= FLAGSHIP_SIZE
    ? <Icon iconName='FavoriteStarFill' style={{ color: 'white', fontSize: 12, transform: 'rotate(45deg)' }} />
    : <div {...props} />

export const STORE_PINS: React.ComponentProps<typeof Map.Ui.Marker>['components'] = {
    onRenderPin: props => <StorePin {...props} />,
    onRenderDot: props => <StoreDot {...props} />,
}

export const PinLegend = () => {
    const { formatting } = usePcfContext()
    return <Stack horizontal wrap tokens={{ childrenGap: 16, padding: '8px 0 0' }}>
        {STATUSES.map(status => <Text key={status.Value} variant='small'>
            <Icon iconName='CircleFill' style={{ color: status.Color }} /> {status.Label}
        </Text>)}
        <Text variant='small'><Icon iconName='FavoriteStarFill' /> Flagship, {formatting.formatInteger(FLAGSHIP_SIZE)} m² or more</Text>
    </Stack>
}
`,xn=`import dayjs from 'dayjs'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const weeksFromNow = (weeks: number) => dayjs().add(weeks, 'week').format('YYYY-MM-DD')

export const STATUSES = [
    { Value: 1, Label: 'Open', Color: '#107c10' },
    { Value: 2, Label: 'Opening soon', Color: '#0078d4' },
    { Value: 3, Label: 'Planned', Color: '#8a8886' },
]

const STORES = [
    { id: 's1', name: 'Manchester Arndale', city: 'Manchester', manager: 'Priya Shah', openedon: '2019-03-14', sizesqm: 420, status: 1, lat: 53.4831, lng: -2.2400 },
    { id: 's2', name: 'Leeds Trinity', city: 'Leeds', manager: 'Tom Hughes', openedon: '2020-10-02', sizesqm: 310, status: 1, lat: 53.7958, lng: -1.5446 },
    { id: 's3', name: 'Birmingham Bullring', city: 'Birmingham', manager: 'Grace Okafor', openedon: weeksFromNow(6), sizesqm: 520, status: 2, lat: 52.4776, lng: -1.8946 },
    { id: 's4', name: 'Bristol Cabot Circus', city: 'Bristol', manager: 'Owen Price', openedon: '2018-06-09', sizesqm: 380, status: 1, lat: 51.4585, lng: -2.5843 },
    { id: 's5', name: 'Glasgow Buchanan', city: 'Glasgow', manager: 'Isla Campbell', openedon: weeksFromNow(30), sizesqm: 450, status: 3, lat: 55.8628, lng: -4.2518 },
    { id: 's6', name: 'London Covent Garden', city: 'London', manager: 'Amelia Clarke', openedon: '2017-09-21', sizesqm: 610, status: 1, lat: 51.5117, lng: -0.1240 },
    { id: 's7', name: 'Cardiff St David\\'s', city: 'Cardiff', manager: 'Rhys Evans', openedon: weeksFromNow(10), sizesqm: 290, status: 2, lat: 51.4797, lng: -3.1745 },
]

export const loadStores = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText },
            { name: 'openedon', displayName: 'Opening date', dataType: DataTypes.DateAndTimeDateOnly },
            { name: 'sizesqm', displayName: 'Floor space (m²)', dataType: DataTypes.WholeNone },
            { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
`,wn=`import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadStores } from './stores'
import { StorePopup } from './StorePopup'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadStores}>
    <Map.Leaflet.Root
        fieldMapping={FIELD_MAPPING}
        height='480px'
        components={{ marker: { popup: { onRender: () => <StorePopup /> } } }} />
</DatasetControl.Root>
`,Dn=`import React from 'react'
import { Map } from '@talxis/base-controls'

export const StorePopup = () => <>
    <Map.Popup.Header statusColumnName='status' />
    <Map.Ui.Popup.Body>
        <Map.Popup.FieldList>
            <Map.Popup.Field columnName='manager' iconName='Contact' />
            <Map.Popup.Field columnName='openedon' iconName='Calendar' />
            <Map.Popup.Field columnName='sizesqm' iconName='Home' />
        </Map.Popup.FieldList>
    </Map.Ui.Popup.Body>
</>
`,_n=`import dayjs from 'dayjs'
import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const weeksFromNow = (weeks: number) => dayjs().add(weeks, 'week').format('YYYY-MM-DD')

export const STATUSES = [
    { Value: 1, Label: 'Open', Color: '#107c10' },
    { Value: 2, Label: 'Opening soon', Color: '#0078d4' },
    { Value: 3, Label: 'Planned', Color: '#8a8886' },
]

const STORES = [
    { id: 's1', name: 'Manchester Arndale', city: 'Manchester', manager: 'Priya Shah', openedon: '2019-03-14', sizesqm: 420, status: 1, lat: 53.4831, lng: -2.2400 },
    { id: 's2', name: 'Leeds Trinity', city: 'Leeds', manager: 'Tom Hughes', openedon: '2020-10-02', sizesqm: 310, status: 1, lat: 53.7958, lng: -1.5446 },
    { id: 's3', name: 'Birmingham Bullring', city: 'Birmingham', manager: 'Grace Okafor', openedon: weeksFromNow(6), sizesqm: 520, status: 2, lat: 52.4776, lng: -1.8946 },
    { id: 's4', name: 'Bristol Cabot Circus', city: 'Bristol', manager: 'Owen Price', openedon: '2018-06-09', sizesqm: 380, status: 1, lat: 51.4585, lng: -2.5843 },
    { id: 's5', name: 'Glasgow Buchanan', city: 'Glasgow', manager: 'Isla Campbell', openedon: weeksFromNow(30), sizesqm: 450, status: 3, lat: 55.8628, lng: -4.2518 },
    { id: 's6', name: 'London Covent Garden', city: 'London', manager: 'Amelia Clarke', openedon: '2017-09-21', sizesqm: 610, status: 1, lat: 51.5117, lng: -0.1240 },
    { id: 's7', name: 'Cardiff St David\\'s', city: 'Cardiff', manager: 'Rhys Evans', openedon: weeksFromNow(10), sizesqm: 290, status: 2, lat: 51.4797, lng: -3.1745 },
]

export const loadStores = async () => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'store' },
        columns: [
            { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText },
            { name: 'openedon', displayName: 'Opening date', dataType: DataTypes.DateAndTimeDateOnly },
            { name: 'sizesqm', displayName: 'Floor space (m²)', dataType: DataTypes.WholeNone },
            { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
`,Rn=`import React from 'react'
import { Map, DatasetControl } from '@talxis/base-controls'
import { loadCities } from './cities'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const GridExample = () => <DatasetControl.Root onLoad={loadCities}>
    <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='440px' />
</DatasetControl.Root>
`,In=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const CITIES = [
    { id: 'prague', name: 'Prague', country: 'Czechia', lat: 50.0755, lng: 14.4378 },
    { id: 'vienna', name: 'Vienna', country: 'Austria', lat: 48.2082, lng: 16.3738 },
    { id: 'berlin', name: 'Berlin', country: 'Germany', lat: 52.52, lng: 13.405 },
    { id: 'warsaw', name: 'Warsaw', country: 'Poland', lat: 52.2297, lng: 21.0122 },
    { id: 'budapest', name: 'Budapest', country: 'Hungary', lat: 47.4979, lng: 19.0402 },
    { id: 'bratislava', name: 'Bratislava', country: 'Slovakia', lat: 48.1486, lng: 17.1077 },
]

export const loadCities = async () => ({
    provider: new MemoryDataProvider({
        dataSource: CITIES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'city' },
        columns: [
            { name: 'name', displayName: 'City', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText },
            //loaded for the pins, kept out of the popup
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
`,Nn=`import React from 'react'
import { Map, DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { createOfficesProvider, REGIONS } from './offices'
import { OfficeCount } from './OfficeCount'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All offices', default: true },
    ...REGIONS.map(region => ({ id: String(region.Value), name: \`\${region.Label} region\` })),
]

const COLUMNS = [{ name: 'name' }, { name: 'city' }, { name: 'region' }, { name: 'staff' }, { name: 'lat', isHidden: true }, { name: 'lng', isHidden: true }]

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId !== 'all') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'region', conditionOperator: Operators.Equal.Value, value: viewId }] })
    }
    return { columns: COLUMNS }
}

const loadOffices = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createOfficesProvider(),
    getViews: async () => VIEWS,
    getView,
})

const GridExample = () => <DatasetControl.Root onLoad={loadOffices} height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Map.Leaflet.Root fieldMapping={FIELD_MAPPING}>
            <OfficeCount />
        </Map.Leaflet.Root>
    </DatasetControl.Body>
</DatasetControl.Root>
`,En=`import React from 'react'
import { useMapRecords } from '@talxis/base-controls'
import { Text } from '@fluentui/react'

export const OfficeCount = () => {
    const offices = useMapRecords()
    return <Text block styles={{ root: { paddingTop: 8 } }}>
        {offices.length === 0 ? 'No match: the map keeps its view' : \`\${offices.length} \${offices.length === 1 ? 'office' : 'offices'} on the map\`}
    </Text>
}
`,Pn=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const REGIONS = [
    { Value: 1, Label: 'Central', Color: '#0078d4' },
    { Value: 2, Label: 'West', Color: '#8764b8' },
    { Value: 3, Label: 'North', Color: '#038387' },
]

const OFFICES = [
    { id: 'prague', name: 'Prague office', city: 'Prague', region: 1, staff: 120, lat: 50.0755, lng: 14.4378 },
    { id: 'vienna', name: 'Vienna office', city: 'Vienna', region: 1, staff: 45, lat: 48.2082, lng: 16.3738 },
    { id: 'warsaw', name: 'Warsaw office', city: 'Warsaw', region: 1, staff: 60, lat: 52.2297, lng: 21.0122 },
    { id: 'munich', name: 'Munich office', city: 'Munich', region: 1, staff: 35, lat: 48.1351, lng: 11.5820 },
    { id: 'paris', name: 'Paris office', city: 'Paris', region: 2, staff: 80, lat: 48.8566, lng: 2.3522 },
    { id: 'amsterdam', name: 'Amsterdam office', city: 'Amsterdam', region: 2, staff: 40, lat: 52.3676, lng: 4.9041 },
    { id: 'madrid', name: 'Madrid office', city: 'Madrid', region: 2, staff: 30, lat: 40.4168, lng: -3.7038 },
    { id: 'stockholm', name: 'Stockholm office', city: 'Stockholm', region: 3, staff: 25, lat: 59.3293, lng: 18.0686 },
    { id: 'oslo', name: 'Oslo office', city: 'Oslo', region: 3, staff: 15, lat: 59.9139, lng: 10.7522 },
    { id: 'copenhagen', name: 'Copenhagen office', city: 'Copenhagen', region: 3, staff: 20, lat: 55.6761, lng: 12.5683 },
]

export const OFFICE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Office', dataType: DataTypes.SingleLineText, isPrimary: true },
    { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
    { name: 'region', displayName: 'Region', dataType: DataTypes.OptionSet, metadata: { OptionSet: REGIONS } },
    { name: 'staff', displayName: 'Staff', dataType: DataTypes.WholeNone },
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

export const createOfficesProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: OFFICES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'office', QuickFindColumns: ['name', 'city'] },
        columns: OFFICE_COLUMNS,
    })
    provider.hooks.availableColumns.add(columns => columns.push(...OFFICE_COLUMNS))
    return provider
}
`,Ln=`import React from 'react'
import { Map, DatasetControl, useDataProviderEvents } from '@talxis/base-controls'
import { DefaultButton, Stack, Text } from '@fluentui/react'
import { loadVenues } from './venues'
import { VenuePin, VenuePopup } from './VenueMarker'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const Roadshow = () => {
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const venues = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id].getFormattedValue('name'))
    return <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 12, padding: '8px 0 0' }}>
        <Text>Roadshow: {venues.length > 0 ? venues.join(', ') : 'no venues yet'}</Text>
        <DefaultButton text='Clear' disabled={venues.length === 0} onClick={() => provider.setSelectedRecordIds([])} />
    </Stack>
}

const GridExample = () => <DatasetControl.Root onLoad={loadVenues}>
    <Map.Leaflet.Root
        fieldMapping={FIELD_MAPPING}
        height='480px'
        components={{ marker: { pin: { onRenderPin: props => <VenuePin {...props} /> }, popup: { onRender: () => <VenuePopup /> } } }}>
        <Roadshow />
    </Map.Leaflet.Root>
</DatasetControl.Root>
`,Mn=`import React from 'react'
import { Map } from '@talxis/base-controls'
import { Link } from '@fluentui/react'
import { useVenue } from './useVenue'

export const VenuePin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => <Map.Ui.Marker.Pin {...props} color={useVenue().isSelected ? '#d13438' : undefined} />

export const VenuePopup = () => {
    const { isSelected, toggle } = useVenue()
    return <>
        <Map.Popup.Header />
        <Map.Ui.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='city' iconName='POI' />
                <Map.Popup.Field columnName='seats' iconName='People' />
            </Map.Popup.FieldList>
        </Map.Ui.Popup.Body>
        <Map.Ui.Popup.Footer>
            <Map.Ui.Popup.Footer.End>
                <Link onClick={toggle}>{isSelected ? 'Remove from the roadshow' : 'Add to the roadshow'}</Link>
            </Map.Ui.Popup.Footer.End>
        </Map.Ui.Popup.Footer>
    </>
}
`,Fn=`import { useDataProviderEvents, useMapRecord } from '@talxis/base-controls'

//redraws the pin or popup when the selection changes
export const useVenue = () => {
    const venue = useMapRecord()
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const id = venue.getRecordId()
    const selectedIds = provider.getSelectedRecordIds()
    const isSelected = selectedIds.includes(id)
    const toggle = () => provider.setSelectedRecordIds(isSelected ? selectedIds.filter(selectedId => selectedId !== id) : [...selectedIds, id])
    return { venue, isSelected, toggle }
}
`,An=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const VENUES = [
    { id: 'v1', name: 'Kongresshaus Zürich', city: 'Zürich', seats: 1200, lat: 47.3653, lng: 8.5360 },
    { id: 'v2', name: 'Messe Wien', city: 'Vienna', seats: 2500, lat: 48.2167, lng: 16.4078 },
    { id: 'v3', name: 'O2 universum', city: 'Prague', seats: 1800, lat: 50.1036, lng: 14.4936 },
    { id: 'v4', name: 'ICM München', city: 'Munich', seats: 2000, lat: 48.1366, lng: 11.6964 },
    { id: 'v5', name: 'Hungexpo', city: 'Budapest', seats: 1500, lat: 47.4927, lng: 19.1236 },
    { id: 'v6', name: 'EXPO XXI', city: 'Warsaw', seats: 1100, lat: 52.2291, lng: 20.9750 },
    { id: 'v7', name: 'CityCube Berlin', city: 'Berlin', seats: 3000, lat: 52.5032, lng: 13.2705 },
]

export const loadVenues = async () => {
    const provider = new MemoryDataProvider({
        dataSource: VENUES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'venue' },
        columns: [
            { name: 'name', displayName: 'Venue', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'city', displayName: 'City', dataType: DataTypes.SingleLineText },
            { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    })
    provider.setSelectedRecordIds(['v3'])
    return { provider }
}
`,On=`import React from 'react'
import { Map, DatasetControl, useTheme } from '@talxis/base-controls'
import { ChoiceGroup, IChoiceGroupOption } from '@fluentui/react'
import { loadCities } from './cities'

const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

const ESRI = 'Tiles &copy; <a href="https://www.esri.com">Esri</a>'

//left out, the map draws OpenStreetMap's light tiles
const TILES: { [key: string]: { tileUrl?: string; attribution?: string } } = {
    streets: {},
    dark: { tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}', attribution: ESRI },
    satellite: { tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attribution: ESRI },
}

const OPTIONS: IChoiceGroupOption[] = [
    { key: 'streets', text: 'Streets' },
    { key: 'dark', text: 'Dark' },
    { key: 'satellite', text: 'Satellite' },
]

const GridExample = () => {
    //tiles ignore the app theme, so the dark theme starts on dark tiles
    const [tiles, setTiles] = React.useState(useTheme().isInverted ? 'dark' : 'streets')

    return <div>
        <ChoiceGroup
            label='Tiles'
            selectedKey={tiles}
            options={OPTIONS}
            onChange={(_, option) => option && setTiles(option.key)}
            styles={{ flexContainer: { display: 'flex', gap: 16 } }} />
        <DatasetControl.Root onLoad={loadCities}>
            <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} height='440px' {...TILES[tiles]} />
        </DatasetControl.Root>
    </div>
}
`,Gn=`import { DataTypes, MemoryDataProvider } from '@talxis/base-controls/data'

const CITIES = [
    { id: 'oslo', name: 'Oslo', country: 'Norway', lat: 59.9139, lng: 10.7522 },
    { id: 'stockholm', name: 'Stockholm', country: 'Sweden', lat: 59.3293, lng: 18.0686 },
    { id: 'copenhagen', name: 'Copenhagen', country: 'Denmark', lat: 55.6761, lng: 12.5683 },
    { id: 'helsinki', name: 'Helsinki', country: 'Finland', lat: 60.1699, lng: 24.9384 },
    { id: 'tallinn', name: 'Tallinn', country: 'Estonia', lat: 59.437, lng: 24.7536 },
    { id: 'riga', name: 'Riga', country: 'Latvia', lat: 56.9496, lng: 24.1052 },
]

export const loadCities = async () => ({
    provider: new MemoryDataProvider({
        dataSource: CITIES,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name', LogicalName: 'city' },
        columns: [
            { name: 'name', displayName: 'City', dataType: DataTypes.SingleLineText, isPrimary: true },
            { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText },
            { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
            { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
        ],
    }),
})
`,Vn=`import React from 'react'
import { Text } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControl, IRibbonCommand } from '@talxis/base-controls'
import { createInvoicesProvider } from './invoices'

const GridExample = () => {
    const [exported, setExported] = React.useState('')

    const createExportCommand = (control: IDatasetControl): IRibbonCommand => ({
        id: 'export',
        label: 'Export to CSV',
        icon: { name: 'ExcelDocument' },
        onExecute: () => {
            const lines = control.provider.getRecords().map(invoice => [invoice.getValue('number'), invoice.getValue('customer'), invoice.getValue('amount')].join(','))
            setExported(['Invoice,Customer,Amount', ...lines].join('\\n'))
        },
    })

    const onSetup = (control: IDatasetControl) => control.ribbon.hooks.commands.add(commands => {
        commands.push(createExportCommand(control))
    })

    return <div>
        <DatasetControl.Root onLoad={async () => ({ provider: createInvoicesProvider() })} onSetup={onSetup}>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
        {exported && <pre><Text>{exported}</Text></pre>}
    </div>
}
`,Bn=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const DRAFT = 1
const SENT = 2
const PAID = 3

const COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 130 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 130 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: DRAFT, Label: 'Draft', Color: '#605e5c' },
        { Value: SENT, Label: 'Sent', Color: '#0078d4' },
        { Value: PAID, Label: 'Paid', Color: '#107c10' },
    ] } },
]

const INVOICES = [
    { invoiceid: 'i1', number: 'INV-2041', customer: 'Contoso', amount: 4800, due: '2026-12-15', status: DRAFT },
    { invoiceid: 'i2', number: 'INV-2040', customer: 'Fabrikam', amount: 1250, due: '2026-12-12', status: SENT },
    { invoiceid: 'i3', number: 'INV-2039', customer: 'Northwind', amount: 9600, due: '2026-12-10', status: DRAFT },
    { invoiceid: 'i4', number: 'INV-2038', customer: 'Litware', amount: 2200, due: '2026-12-05', status: SENT },
    { invoiceid: 'i5', number: 'INV-2037', customer: 'Tailspin Toys', amount: 760, due: '2026-11-30', status: PAID },
    { invoiceid: 'i6', number: 'INV-2036', customer: 'Woodgrove Bank', amount: 15400, due: '2026-11-28', status: PAID },
    { invoiceid: 'i7', number: 'INV-2035', customer: 'Proseware', amount: 3100, due: '2026-11-25', status: SENT },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
    columns: COLUMNS,
})
`,Un=`import React from 'react'
import { Text } from '@fluentui/react'
import { IRibbonCommand, IRibbonComponents, Ribbon } from '@talxis/base-controls'

//the slot draws the default with one prop changed
const components: IRibbonComponents = {
    commandBar: {
        onRender: props => <Ribbon.Ui.CommandBar.Commands {...props} commands={props.commands.map(command => ({ ...command, iconOnly: true, title: command.title ?? command.text }))} />,
    },
}

const MAIL_COMMANDS = ['Reply', 'Forward', 'Flag', 'Archive', 'Delete']

const GridExample = () => {
    const [lastRun, setLastRun] = React.useState('Nothing yet')

    const loadCommands = (): IRibbonCommand[] => {
        return MAIL_COMMANDS.map(name => ({ id: name, label: name, icon: { name }, onExecute: () => setLastRun(name) }))
    }

    return <div>
        <Ribbon.Root onLoad={loadCommands} components={components} />
        <Text>Message from Contoso, last command: {lastRun}</Text>
    </div>
}
`,Hn=`import React from 'react'
import { Calendar, Icon, Stack, SwatchColorPicker, Text } from '@fluentui/react'
import { IRibbonCommand, IRibbonComponents, IUiCommand, Ribbon, usePcfContext } from '@talxis/base-controls'

const COLOURS = [
    { id: 'red', label: 'Red', color: '#d13438' },
    { id: 'orange', label: 'Orange', color: '#ca5010' },
    { id: 'green', label: 'Green', color: '#107c10' },
    { id: 'blue', label: 'Blue', color: '#0078d4' },
]

const COMMANDS: IRibbonCommand[] = [
    { id: 'colour', label: 'Colour', icon: { name: 'Color' }, commands: [] },
    { id: 'due', label: 'Due date', icon: { name: 'Calendar' }, commands: [] },
]

const GridExample = () => {
    const { formatting } = usePcfContext()
    const [colour, setColour] = React.useState(COLOURS[3])
    const [due, setDue] = React.useState(new Date(2026, 11, 18))

    const withMenu = (command: IUiCommand): IUiCommand => {
        switch (command.key) {
            case 'colour':
                return { ...command, onRenderMenu: menu => <SwatchColorPicker
                    columnCount={4}
                    cellShape='circle'
                    colorCells={COLOURS}
                    selectedId={colour.id}
                    onChange={(_, id) => {
                        setColour(COLOURS.find(option => option.id === id) ?? colour)
                        menu.onDismiss()
                    }} /> }
            case 'due':
                return { ...command, onRenderMenu: menu => <Calendar
                    value={due}
                    showGoToToday={false}
                    isMonthPickerVisible={false}
                    onSelectDate={date => {
                        setDue(date)
                        menu.onDismiss()
                    }} /> }
            default:
                return command
        }
    }

    const components: IRibbonComponents = {
        commandBar: {
            onRender: props => <Ribbon.Ui.CommandBar.Commands {...props} commands={props.commands.map(withMenu)} />,
        },
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <Ribbon.Root onLoad={() => COMMANDS} components={components} />
        <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12, padding: '0 12px' }}>
            <Icon iconName='TaskSolid' styles={{ root: { color: colour.color, fontSize: 24 } }} />
            <Stack>
                <Text variant='mediumPlus'>Open the store in Leeds</Text>
                <Text variant='small'>{colour.label} · due {formatting.formatDateLong(due)}</Text>
            </Stack>
        </Stack>
    </Stack>
}
`,zn=`import React from 'react'
import { Text } from '@fluentui/react'
import { IUiCommand, Ribbon } from '@talxis/base-controls'

type Alignment = 'left' | 'center' | 'right'

const ICONS: Record<Alignment, string> = { left: 'AlignLeft', center: 'AlignCenter', right: 'AlignRight' }

const GridExample = () => {
    const [isBold, setIsBold] = React.useState(false)
    const [isItalic, setIsItalic] = React.useState(false)
    const [alignment, setAlignment] = React.useState<Alignment>('left')

    const align = (value: Alignment, text: string): IUiCommand => ({ key: value, text, iconName: ICONS[value], checked: alignment === value, onExecute: () => setAlignment(value) })

    const commands: IUiCommand[] = [
        { key: 'bold', text: 'Bold', iconName: 'Bold', iconOnly: true, title: 'Bold', checked: isBold, onExecute: () => setIsBold(!isBold) },
        { key: 'italic', text: 'Italic', iconName: 'Italic', iconOnly: true, title: 'Italic', checked: isItalic, onExecute: () => setIsItalic(!isItalic) },
        { key: 'align', text: 'Align', iconName: ICONS[alignment], commands: [
            align('left', 'Left'),
            align('center', 'Centre'),
            align('right', 'Right'),
        ] },
    ]

    return <div>
        <Ribbon.Ui.CommandBar commands={commands} />
        <Text block style={{ fontWeight: isBold ? 600 : 400, fontStyle: isItalic ? 'italic' : 'normal', textAlign: alignment }}>
            The store opens on Saturday at nine.
        </Text>
    </div>
}
`,Wn=`import React from 'react'
import { Text } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const [status, setStatus] = React.useState('Waiting for approval')

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'approve', label: 'Approve', icon: { name: 'CheckMark' }, onExecute: async () => {
            await wait(800)
            setStatus('Approved')
        } },
        { id: 'pay', label: 'Pay now', icon: { name: 'Money' }, onExecute: async () => {
            await wait(800)
            throw new Error('The bank refused the payment: the account number is missing.')
        } },
    ]

    return <div>
        <Ribbon.Root onLoad={loadCommands} />
        <Text>Invoice INV-2041: {status}</Text>
    </div>
}
`,jn=`import React from 'react'
import { MessageBar, MessageBarType, Stack, Text } from '@fluentui/react'
import { IRibbonCommand, IRibbonComponents, Ribbon } from '@talxis/base-controls'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const getMessage = (error: unknown) => error instanceof Error ? error.message : String(error)

const components: IRibbonComponents = {
    executeError: {
        onRender: props => <Stack tokens={{ childrenGap: 4 }}>
            {props.failures.map((failure, index) => <MessageBar key={index} messageBarType={MessageBarType.error} onDismiss={() => props.onDismiss(failure)}>
                {getMessage(failure.error)}
            </MessageBar>)}
        </Stack>,
    },
}

const GridExample = () => {
    const [status, setStatus] = React.useState('Waiting for payment')

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'reserve', label: 'Reserve stock', icon: { name: 'Package' }, onExecute: async () => {
            await wait(600)
            setStatus('Stock reserved')
        } },
        { id: 'charge', label: 'Charge the card', icon: { name: 'PaymentCard' }, onExecute: async () => {
            await wait(600)
            throw new Error('The card ending 4421 was declined.')
        } },
        { id: 'ship', label: 'Send to the warehouse', icon: { name: 'DeliveryTruck' }, onExecute: async () => {
            await wait(600)
            throw new Error('The warehouse in Brno is offline until 14:00.')
        } },
    ]

    return <div>
        <Ribbon.Root onLoad={loadCommands} components={components} />
        <Text block styles={{ root: { marginTop: 8 } }}>Order SO-1187: {status}</Text>
    </div>
}
`,Kn=`import React from 'react'
import { Checkbox, Stack } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

const COMMANDS: IRibbonCommand[] = [
    { id: 'new', label: 'New invoice', icon: { name: 'Add' }, onExecute: () => undefined },
    { id: 'export', label: 'Export', icon: { name: 'Download' }, onExecute: () => undefined },
]

const GridExample = () => {
    const [isServerUp, setIsServerUp] = React.useState(false)

    //stands in for asking your server which commands the user may run
    const loadCommands = (): IRibbonCommand[] => {
        if (!isServerUp) {
            throw new Error('The commands could not be loaded: the server did not answer.')
        }
        return COMMANDS
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Checkbox label='The server answers' checked={isServerUp} onChange={(_, checked) => setIsServerUp(!!checked)} />
        <Ribbon.Root onLoad={loadCommands} />
    </Stack>
}
`,Yn=`import React from 'react'
import { Text, Toggle } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

const GridExample = () => {
    const [isLocked, setIsLocked] = React.useState(true)
    const [lastRun, setLastRun] = React.useState('Nothing yet')

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'save', label: 'Save', icon: { name: 'Save' }, onExecute: () => setLastRun('Save') },
        { id: 'insert', label: 'Insert', icon: { name: 'Add' }, commands: [
            { id: 'table', label: 'Table', onExecute: () => setLastRun('Insert a table') },
            { id: 'image', label: 'Image', onExecute: () => setLastRun('Insert an image') },
        ] },
        { id: 'publish', label: 'Publish', icon: { name: 'Globe' }, onExecute: () => setLastRun('Publish') },
    ]

    return <div>
        <Toggle label='Someone else is editing this page' inlineLabel checked={isLocked} onChange={(_, checked) => setIsLocked(!!checked)} />
        <Ribbon.Root onLoad={loadCommands} disabled={isLocked} />
        <Text>Last command: {lastRun}</Text>
    </div>
}
`,$n=`import React from 'react'
import { Text } from '@fluentui/react'
import { IRibbon, IRibbonCommand, Ribbon } from '@talxis/base-controls'

type InvoiceStatus = 'Draft' | 'Sent' | 'Paid'

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const [status, setStatus] = React.useState<InvoiceStatus>('Draft')
    const ribbonRef = React.useRef<IRibbon>()

    //the ribbon loads its commands again only when told
    React.useEffect(() => {
        ribbonRef.current?.reload()
    }, [status])

    const loadCommands = (): IRibbonCommand[] => {
        if (status === 'Draft') {
            return [{ id: 'send', label: 'Send', icon: { name: 'Send' }, onExecute: () => setStatus('Sent') }]
        }
        if (status === 'Sent') {
            return [
                { id: 'paid', label: 'Mark as paid', icon: { name: 'Money' }, onExecute: () => setStatus('Paid') },
                { id: 'remind', label: 'Send reminder', icon: { name: 'Mail' }, onExecute: () => wait(1000) },
            ]
        }
        return [{ id: 'reopen', label: 'Start again', icon: { name: 'Undo' }, onExecute: () => setStatus('Draft') }]
    }

    return <div>
        <Ribbon.Root onLoad={loadCommands} onSetup={ribbon => { ribbonRef.current = ribbon }} />
        <Text>Invoice INV-2041 is {status.toLowerCase()}.</Text>
    </div>
}
`,qn=`import React from 'react'
import dayjs from 'dayjs'
import { ProgressIndicator, Stack, Text } from '@fluentui/react'
import { IRibbon, IRibbonCommand, Ribbon, usePcfContext } from '@talxis/base-controls'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const COMMANDS: IRibbonCommand[] = [
    { id: 'labels', label: 'Print labels', icon: { name: 'Print' }, onExecute: () => wait(1500) },
    { id: 'courier', label: 'Book a courier', icon: { name: 'DeliveryTruck' }, onExecute: () => wait(3000) },
    { id: 'email', label: 'Email the customer', icon: { name: 'Mail' }, onExecute: () => wait(1000) },
]

const GridExample = () => {
    const { formatting } = usePcfContext()
    const [running, setRunning] = React.useState<string[]>([])
    const [log, setLog] = React.useState<string[]>([])

    const onSetup = (ribbon: IRibbon) => {
        ribbon.events.addEventListener('onBeforeExecute', command => setRunning(labels => [...labels, command.label]))
        ribbon.events.addEventListener('onAfterExecute', command => {
            setRunning(labels => labels.filter(label => label !== command.label))
            setLog(entries => [\`\${command.label}: done at \${dayjs().format(formatting.dateFormattingInfo.shortTimePattern)}\`, ...entries].slice(0, 3))
        })
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <Ribbon.Root onLoad={() => COMMANDS} onSetup={onSetup} />
        <ProgressIndicator
            label={running.length > 0 ? \`Running: \${running.join(', ')}\` : 'Order SO-1187 is ready to ship'}
            percentComplete={running.length > 0 ? undefined : 0} />
        {log.map(entry => <Text key={entry} variant='small'>{entry}</Text>)}
    </Stack>
}
`,Qn=`import React from 'react'
import { Text } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const [lastRun, setLastRun] = React.useState('Nothing yet')

    const run = (name: string) => async () => {
        await wait(1000)
        setLastRun(name)
    }

    const loadCommands = (): IRibbonCommand[] => {
        return [
            { id: 'send', label: 'Send quote', icon: { name: 'Send' }, onExecute: run('Send quote') },
            { id: 'download', label: 'Download', icon: { name: 'Download' }, commands: [
                { id: 'pdf', label: 'As PDF', icon: { name: 'PDF' }, onExecute: run('Download as PDF') },
                { id: 'word', label: 'As Word', icon: { name: 'WordDocument' }, onExecute: run('Download as Word') },
            ] },
            { id: 'print', label: 'Print', icon: { name: 'Print', only: true }, onExecute: run('Print') },
        ]
    }

    return <div>
        <Ribbon.Root onLoad={loadCommands} />
        <Text>Quote Q-1042, last command: {lastRun}</Text>
    </div>
}
`,Xn=`import React from 'react'
import { Slider, Stack, Text } from '@fluentui/react'
import { IRibbonCommand, Ribbon } from '@talxis/base-controls'

const GridExample = () => {
    const [lastRun, setLastRun] = React.useState('Nothing yet')
    const [width, setWidth] = React.useState(760)

    const loadCommands = (): IRibbonCommand[] => [
        { id: 'edit', label: 'Edit', icon: { name: 'Edit' }, onExecute: () => setLastRun('Edit') },
        { id: 'share', label: 'Share', icon: { name: 'Share' }, commands: [
            { id: 'email', label: 'By email', icon: { name: 'Mail' }, onExecute: () => setLastRun('Share by email') },
            { id: 'link', label: 'Copy a link', icon: { name: 'Link' }, onExecute: () => setLastRun('Copy a link') },
        ] },
        { id: 'download', label: 'Download', icon: { name: 'Download' }, onExecute: () => setLastRun('Download') },
        { id: 'archive', label: 'Archive', icon: { name: 'Archive' }, disabled: true, tooltip: 'Only a signed contract can be archived', onExecute: () => setLastRun('Archive') },
        { id: 'history', label: 'Version history', icon: { name: 'History' }, onExecute: () => setLastRun('Version history') },
        { id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => setLastRun('Delete') },
    ]

    return <Stack tokens={{ childrenGap: 8 }}>
        <Slider label='Width of the page' min={200} max={760} step={10} value={width} onChange={setWidth} valueFormat={value => \`\${value} px\`} showValue styles={{ root: { maxWidth: 420 } }} />
        <Stack styles={{ root: { width, maxWidth: '100%' } }}>
            <Ribbon.Root onLoad={loadCommands} />
        </Stack>
        <Text>Last command: {lastRun}</Text>
    </Stack>
}
`,Jn=`import React from 'react'
import { Grid, createRowSelectionModule, DatasetControl, IRibbon, IRibbonCommand, useDataProvider } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'
import { createInvoicesProvider, DRAFT, PAID, SENT } from './invoices'

//DatasetControl.Ribbon loads its commands again whenever the selection changes
const InvoicesRibbon = () => {
    const provider = useDataProvider()

    const loadCommands = (ribbon: IRibbon): IRibbonCommand[] => {
        const selected = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
        const drafts = selected.filter(invoice => Number(invoice.getValue('status')) === DRAFT)
        const sent = selected.filter(invoice => Number(invoice.getValue('status')) === SENT)

        const setStatus = async (invoices: IRecord[], status: number) => {
            invoices.forEach(invoice => invoice.setValue('status', status))
            await provider.save(invoices)
            await ribbon.reload()
        }

        const commands: IRibbonCommand[] = []
        if (drafts.length > 0) {
            commands.push({ id: 'send', label: drafts.length === 1 ? 'Send 1 invoice' : \`Send \${drafts.length} invoices\`, icon: { name: 'Send' }, onExecute: () => setStatus(drafts, SENT) })
        }
        if (sent.length > 0) {
            commands.push({ id: 'paid', label: \`Mark \${sent.length} as paid\`, icon: { name: 'Money' }, onExecute: () => setStatus(sent, PAID) })
        }
        return commands
    }

    return <DatasetControl.Ribbon onLoad={loadCommands} />
}

const loadInvoices = async () => {
    const provider = createInvoicesProvider()
    provider.setSelectedRecordIds(['i1', 'i2'])
    return { provider }
}

const GridExample = () => <DatasetControl.Root onLoad={loadInvoices}>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <InvoicesRibbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Zn=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const DRAFT = 1
export const SENT = 2
export const PAID = 3

const COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 130 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 130 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: DRAFT, Label: 'Draft', Color: '#605e5c' },
        { Value: SENT, Label: 'Sent', Color: '#0078d4' },
        { Value: PAID, Label: 'Paid', Color: '#107c10' },
    ] } },
]

const INVOICES = [
    { invoiceid: 'i1', number: 'INV-2041', customer: 'Contoso', amount: 4800, due: '2026-12-15', status: DRAFT },
    { invoiceid: 'i2', number: 'INV-2040', customer: 'Fabrikam', amount: 1250, due: '2026-12-12', status: SENT },
    { invoiceid: 'i3', number: 'INV-2039', customer: 'Northwind', amount: 9600, due: '2026-12-10', status: DRAFT },
    { invoiceid: 'i4', number: 'INV-2038', customer: 'Litware', amount: 2200, due: '2026-12-05', status: SENT },
    { invoiceid: 'i5', number: 'INV-2037', customer: 'Tailspin Toys', amount: 760, due: '2026-11-30', status: PAID },
    { invoiceid: 'i6', number: 'INV-2036', customer: 'Woodgrove Bank', amount: 15400, due: '2026-11-28', status: PAID },
    { invoiceid: 'i7', number: 'INV-2035', customer: 'Proseware', amount: 3100, due: '2026-11-25', status: SENT },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice' },
    columns: COLUMNS,
})
`,eo=`import React from 'react'
import { Persona, PersonaSize, Stack, Text, useTheme } from '@fluentui/react'
import { Grid, DatasetControl, IGrid } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'
import { createEmployeesProvider } from './employees'

const EmployeeCard = (props: { employee?: IRecord }) => {
    const theme = useTheme()
    const { employee } = props
    return <Stack aria-label='Employee card' tokens={{ childrenGap: 12 }} styles={{ root: {
        flex: '1 1 240px', padding: 20, borderRadius: theme.effects.roundedCorner4, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
    } }}>
        {employee
            ? <>
                <Persona text={employee.getFormattedValue('name') ?? ''} secondaryText={employee.getFormattedValue('role') ?? ''} size={PersonaSize.size56} />
                <Text>{employee.getFormattedValue('department')} in {employee.getFormattedValue('office')}</Text>
                <Text styles={{ root: { color: theme.palette.neutralSecondary } }}>With us since {employee.getFormattedValue('started')}</Text>
            </>
            : <Text styles={{ root: { color: theme.palette.neutralSecondary } }}>Click a person in the list.</Text>}
    </Stack>
}

const GridExample = () => {
    const [employee, setEmployee] = React.useState<IRecord>()

    //runs for every grid the control draws
    const onGridSetup = (grid: IGrid) => grid.rows.events.addEventListener('onRowClicked', setEmployee)

    return <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <Stack.Item grow styles={{ root: { flex: '1 1 460px', minWidth: 0 } }}>
            <DatasetControl.Root onLoad={async () => ({ provider: createEmployeesProvider() })}>
                <DatasetControl.Body>
                    <Grid.ClientSide onSetup={onGridSetup} />
                </DatasetControl.Body>
            </DatasetControl.Root>
        </Stack.Item>
        <EmployeeCard employee={employee} />
    </Stack>
}
`,to=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const EMPLOYEE_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'role', displayName: 'Role', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'office', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 100 },
    { name: 'started', displayName: 'Started', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const EMPLOYEES = [
    { employeeid: 'e1', name: 'Marta Nowak', role: 'Head of logistics', department: 'Operations', office: 'Kraków', started: '2019-03-01' },
    { employeeid: 'e2', name: 'Tomáš Dvořák', role: 'Warehouse lead', department: 'Operations', office: 'Brno', started: '2021-06-14' },
    { employeeid: 'e3', name: 'Lena Fischer', role: 'Account manager', department: 'Sales', office: 'Vienna', started: '2020-09-01' },
    { employeeid: 'e4', name: 'Ben Carter', role: 'Customer support', department: 'Service', office: 'Prague', started: '2023-01-09' },
    { employeeid: 'e5', name: 'Chloé Martin', role: 'Product designer', department: 'Product', office: 'Prague', started: '2022-04-19' },
    { employeeid: 'e6', name: 'David Kim', role: 'Data analyst', department: 'Finance', office: 'Vienna', started: '2024-02-05' },
]

export const createEmployeesProvider = () => new MemoryDataProvider({
    dataSource: EMPLOYEES,
    metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee' },
    columns: EMPLOYEE_COLUMNS,
})
`,ao=`import React from 'react'
import { CommandBar, ICommandBarItemProps, Stack, Text } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControl, IDatasetControlView, IDatasetControlViewDefinition } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { createShipmentsProvider, DELAYED } from './shipments'

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All shipments', default: true },
    { id: 'delayed', name: 'Delayed shipments' },
]

const getView = async (viewId: string, provider: IDataProvider): Promise<IDatasetControlViewDefinition> => {
    if (viewId === 'delayed') {
        provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(DELAYED) }] })
    }
    return { columns: [{ name: 'reference' }, { name: 'customer' }, { name: 'destination' }, { name: 'status' }, { name: 'due' }] }
}

const GridExample = () => {
    const [control, setControl] = React.useState<IDatasetControl>()
    const [, setRevision] = React.useState(0)
    const rerender = () => setRevision(revision => revision + 1)

    //a new control for every load, so keep the latest
    const onSetup = (control: IDatasetControl) => {
        setControl(control)
        control.lifecycle.events.addEventListener('onStatusChanged', rerender)
        control.pagination.events.addEventListener('onPagingChanged', rerender)
    }

    const isReady = control?.lifecycle.getStatus() === 'ready'
    const summary = isReady
        ? \`\${control!.getView()?.name}, page \${control!.pagination.getPageNumber()} of \${control!.pagination.getPageCount()}\`
        : 'Loading...'

    const commands: ICommandBarItemProps[] = [
        { key: 'delayed', text: 'Delayed only', iconProps: { iconName: 'Warning' }, disabled: !isReady, onClick: () => { control!.loadView('delayed') } },
        { key: 'all', text: 'All shipments', iconProps: { iconName: 'BulletedList' }, disabled: !isReady, onClick: () => { control!.loadView('all') } },
        { key: 'find', text: 'Find Contoso', iconProps: { iconName: 'Search' }, disabled: !isReady, onClick: () => {
            control!.quickFind.setQuery('Contoso')
            control!.quickFind.search()
        } },
        { key: 'next', text: 'Next page', iconProps: { iconName: 'Forward' }, disabled: !isReady || !control!.pagination.canMoveNext(), onClick: () => control!.pagination.moveNext() },
    ]
    const summaryItem: ICommandBarItemProps = { key: 'summary', onRender: () => <Text styles={{ root: { alignSelf: 'center', padding: '0 8px' } }}>{summary}</Text> }

    return <Stack tokens={{ childrenGap: 8 }}>
        <CommandBar items={commands} farItems={[summaryItem]} styles={{ root: { padding: 0 } }} />
        <DatasetControl.Root onSetup={onSetup} onLoad={async () => ({ provider: createShipmentsProvider(5), getViews: async () => VIEWS, getView })}>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <DatasetControl.ViewSwitcher />
                </DatasetControl.Header.Start>
                <DatasetControl.Header.End>
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End>
                    <DatasetControl.Pagination />
                </DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl.Root>
    </Stack>
}
`,no=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const BOOKED = 1
export const IN_TRANSIT = 2
export const DELAYED = 3
export const DELIVERED = 4

export const SHIPMENT_COLUMNS: IColumn[] = [
    { name: 'reference', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'destination', displayName: 'Destination', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'carrier', displayName: 'Carrier', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: BOOKED, Label: 'Booked', Color: '#0078d4' },
        { Value: IN_TRANSIT, Label: 'In transit', Color: '#8764b8' },
        { Value: DELAYED, Label: 'Delayed', Color: '#d13438' },
        { Value: DELIVERED, Label: 'Delivered', Color: '#107c10' },
    ] } },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'weight', displayName: 'Weight (kg)', dataType: DataTypes.WholeNone, visualSizeFactor: 110 },
]

export const SHIPMENTS = [
    { shipmentid: 's1', reference: 'SH-1041', customer: 'Contoso', destination: 'Prague', carrier: 'DHL', status: IN_TRANSIT, due: '2026-12-07', weight: 420 },
    { shipmentid: 's2', reference: 'SH-1042', customer: 'Fabrikam', destination: 'Vienna', carrier: 'DB Schenker', status: DELAYED, due: '2026-12-03', weight: 1250 },
    { shipmentid: 's3', reference: 'SH-1043', customer: 'Northwind', destination: 'Berlin', carrier: 'DHL', status: BOOKED, due: '2026-12-10', weight: 85 },
    { shipmentid: 's4', reference: 'SH-1044', customer: 'Litware', destination: 'Warsaw', carrier: 'Raben', status: DELIVERED, due: '2026-11-28', weight: 640 },
    { shipmentid: 's5', reference: 'SH-1045', customer: 'Contoso', destination: 'Brno', carrier: 'PPL', status: BOOKED, due: '2026-12-09', weight: 32 },
    { shipmentid: 's6', reference: 'SH-1046', customer: 'Tailspin Toys', destination: 'Budapest', carrier: 'DB Schenker', status: IN_TRANSIT, due: '2026-12-06', weight: 980 },
    { shipmentid: 's7', reference: 'SH-1047', customer: 'Woodgrove Bank', destination: 'Munich', carrier: 'DHL', status: DELAYED, due: '2026-12-02', weight: 150 },
    { shipmentid: 's8', reference: 'SH-1048', customer: 'Proseware', destination: 'Bratislava', carrier: 'Raben', status: DELIVERED, due: '2026-11-30', weight: 2100 },
    { shipmentid: 's9', reference: 'SH-1049', customer: 'Alpine Ski House', destination: 'Innsbruck', carrier: 'DB Schenker', status: IN_TRANSIT, due: '2026-12-08', weight: 760 },
    { shipmentid: 's10', reference: 'SH-1050', customer: 'Fabrikam', destination: 'Linz', carrier: 'PPL', status: BOOKED, due: '2026-12-11', weight: 54 },
    { shipmentid: 's11', reference: 'SH-1051', customer: 'Wide World Importers', destination: 'Hamburg', carrier: 'DHL', status: DELAYED, due: '2026-12-01', weight: 3400 },
    { shipmentid: 's12', reference: 'SH-1052', customer: 'Northwind', destination: 'Dresden', carrier: 'Raben', status: IN_TRANSIT, due: '2026-12-05', weight: 210 },
    { shipmentid: 's13', reference: 'SH-1053', customer: 'Contoso', destination: 'Ostrava', carrier: 'PPL', status: DELIVERED, due: '2026-11-27', weight: 18 },
    { shipmentid: 's14', reference: 'SH-1054', customer: 'Litware', destination: 'Kraków', carrier: 'DB Schenker', status: BOOKED, due: '2026-12-12', weight: 1320 },
    { shipmentid: 's15', reference: 'SH-1055', customer: 'Tailspin Toys', destination: 'Graz', carrier: 'DHL', status: IN_TRANSIT, due: '2026-12-06', weight: 95 },
    { shipmentid: 's16', reference: 'SH-1056', customer: 'Proseware', destination: 'Leipzig', carrier: 'Raben', status: DELAYED, due: '2026-12-04', weight: 870 },
]

export const createShipmentsProvider = (pageSize?: number) => {
    const provider = new MemoryDataProvider({
        dataSource: SHIPMENTS,
        metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'reference', LogicalName: 'shipment', QuickFindColumns: ['reference', 'customer', 'destination'] },
        columns: SHIPMENT_COLUMNS,
        pageSize,
    })
    //what the views may pick their columns from
    provider.hooks.availableColumns.add(columns => columns.push(...SHIPMENT_COLUMNS))
    return provider
}
`,oo=`import React from 'react'
import { DefaultButton, Icon, Stack, Text, useTheme } from '@fluentui/react'
import { Grid, createSortingModule, DatasetControl, IDatasetControl, IGrid, IRuntime } from '@talxis/base-controls'
import { createProductsProvider } from './products'

interface ILogEntry {
    id: number
    time: number
    source: string
    text: string
}

const ICONS: { [text: string]: string } = { initializing: 'Add', rendering: 'Edit', ready: 'CompletedSolid', destroyed: 'Delete', 'data loaded': 'Download' }

const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const GridExample = () => {
    const theme = useTheme()
    const [entries, setEntries] = React.useState<ILogEntry[]>([])
    const [control, setControl] = React.useState<IDatasetControl>()
    const startRef = React.useRef(0)
    const nextIdRef = React.useRef(0)

    const log = (source: string, text: string) => {
        const entry = { id: nextIdRef.current++, time: Math.round(performance.now() - startRef.current), source, text }
        setEntries(entries => [...entries, entry].slice(-13))
    }

    //the same for every control, as each one is a runtime
    const watch = (source: string, runtime: IRuntime) => {
        log(source, runtime.lifecycle.getStatus())
        runtime.lifecycle.events.addEventListener('onStatusChanged', status => log(source, status))
    }

    const onSetup = (control: IDatasetControl) => {
        startRef.current = performance.now()
        setControl(control)
        watch('Dataset control', control)
        control.ribbon.services.observe('ribbon', ribbon => watch('Ribbon', ribbon))
    }

    const onGridSetup = (grid: IGrid) => {
        watch('Grid', grid)
        grid.events.addEventListener('onDataLoaded', () => log('Grid', 'data loaded'))
    }

    return <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
        <Stack.Item grow styles={{ root: { flex: '1 1 420px', minWidth: 0 } }}>
            <DatasetControl.Root onSetup={onSetup} onLoad={async () => {
                await wait(400)
                return { provider: createProductsProvider() }
            }}>
                <DatasetControl.Header>
                    <DatasetControl.Header.End>
                        <DatasetControl.Ribbon />
                    </DatasetControl.Header.End>
                </DatasetControl.Header>
                <DatasetControl.Body>
                    <Grid.ClientSide enableOptionSetColors modules={[createSortingModule()]} onSetup={onGridSetup} />
                </DatasetControl.Body>
                <DatasetControl.Footer>
                    <DatasetControl.Footer.End>
                        <DatasetControl.Pagination />
                    </DatasetControl.Footer.End>
                </DatasetControl.Footer>
            </DatasetControl.Root>
        </Stack.Item>
        <Stack aria-label='Event log' tokens={{ childrenGap: 6 }} styles={{ root: {
            flex: '1 1 260px', padding: 16, borderRadius: theme.effects.roundedCorner4, boxShadow: theme.effects.elevation8, background: theme.semanticColors.bodyBackground,
        } }}>
            <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
                <Text variant='mediumPlus' styles={{ root: { flexGrow: 1, fontWeight: 600 } }}>Event log</Text>
                <DefaultButton text='Reload' iconProps={{ iconName: 'Sync' }} disabled={!control} onClick={() => control!.reload()} />
                <DefaultButton text='Clear' onClick={() => setEntries([])} />
            </Stack>
            {entries.map(entry => <Stack key={entry.id} horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
                <Icon iconName={ICONS[entry.text] ?? 'Info'} styles={{ root: { color: entry.text === 'ready' ? theme.semanticColors.successIcon : theme.palette.themePrimary } }} />
                <Text variant='small' styles={{ root: { flexGrow: 1 } }}><b>{entry.source}</b> {entry.text}</Text>
                <Text variant='small' styles={{ root: { color: theme.palette.neutralSecondary } }}>+{entry.time} ms</Text>
            </Stack>)}
        </Stack>
    </Stack>
}
`,ro=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const PRODUCT_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 200 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 90 },
    { name: 'availability', displayName: 'Availability', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: 1, Label: 'Available', Color: '#107c10' },
        { Value: 2, Label: 'Running low', Color: '#c19c00' },
        { Value: 3, Label: 'Sold out', Color: '#d13438' },
    ] } },
]

export const PRODUCTS = [
    { productid: 'p1', name: 'Oak dining table', category: 'Furniture', stock: 14, availability: 1 },
    { productid: 'p2', name: 'Linen sofa, three seats', category: 'Furniture', stock: 3, availability: 2 },
    { productid: 'p3', name: 'Brass floor lamp', category: 'Lighting', stock: 0, availability: 3 },
    { productid: 'p4', name: 'Wool rug, 200 x 300', category: 'Textiles', stock: 22, availability: 1 },
    { productid: 'p5', name: 'Walnut bookcase', category: 'Furniture', stock: 6, availability: 1 },
    { productid: 'p6', name: 'Ceramic table lamp', category: 'Lighting', stock: 2, availability: 2 },
    { productid: 'p7', name: 'Velvet armchair', category: 'Furniture', stock: 9, availability: 1 },
    { productid: 'p8', name: 'Cotton throw', category: 'Textiles', stock: 0, availability: 3 },
    { productid: 'p9', name: 'Pendant light', category: 'Lighting', stock: 31, availability: 1 },
    { productid: 'p10', name: 'Side table', category: 'Furniture', stock: 4, availability: 2 },
]

export const createProductsProvider = () => new MemoryDataProvider({
    dataSource: PRODUCTS,
    metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product' },
    columns: PRODUCT_COLUMNS,
    pageSize: 5,
})
`,so=`import React from 'react'
import { PrimaryButton } from '@fluentui/react'
import { Grid, createRowSelectionModule, DatasetControl, IDatasetControl, useDataProviderEvents, useDatasetControl } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'
import { createOrdersProvider, PACKED, WAITING } from './orders'

//stands in for a call to your server
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const packOrders = async (orders: IRecord[]) => {
    await wait(1800)
    const done = orders.find(order => Number(order.getValue('status')) !== WAITING)
    if (done) {
        throw new Error(\`\${done.getValue('number')} is not waiting to be packed.\`)
    }
    orders.forEach(order => order.setValue('status', PACKED))
}

const PackButton = () => {
    const control = useDatasetControl()
    const provider = useDataProviderEvents(['onRecordsSelected'])
    const orders = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id])
    const count = orders.length === 1 ? '1 order' : \`\${orders.length} orders\`

    const onClick = async () => {
        const isDone = await control.execute(async () => {
            await packOrders(orders)
            await provider.save(orders)
            return true
        }, {
            loading: { message: \`Packing \${count}...\` },
            error: { title: 'The orders could not be packed.', rethrow: false },
        })
        if (isDone) {
            provider.clearSelectedRecordIds()
            control.notifications.add({ id: 'courier', level: 'SUCCESS', text: \`Packed \${count}. The 14:00 courier collects them.\`, onDismiss: () => control.notifications.remove('courier') })
        }
    }

    return <PrimaryButton text={orders.length === 0 ? 'Pack orders' : \`Pack \${count}\`} iconProps={{ iconName: 'Package' }} disabled={orders.length === 0} onClick={onClick} />
}

const onSetup = (control: IDatasetControl) => control.notifications.add({ id: 'courier', level: 'INFO', text: 'The courier collects packed orders at 14:00.' })

const GridExample = () => <DatasetControl.Root onSetup={onSetup} onLoad={async () => ({ provider: createOrdersProvider() })}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <PackButton />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Notifications />
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,io=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const WAITING = 1
export const PACKED = 2
export const SHIPPED = 3

export const ORDER_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Order', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 180 },
    { name: 'items', displayName: 'Items', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
    { name: 'country', displayName: 'Ships to', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, visualSizeFactor: 120, metadata: { OptionSet: [
        { Value: WAITING, Label: 'Waiting', Color: '#c19c00' },
        { Value: PACKED, Label: 'Packed', Color: '#0078d4' },
        { Value: SHIPPED, Label: 'Shipped', Color: '#107c10' },
    ] } },
]

export const ORDERS = [
    { orderid: 'o1', number: 'WO-2201', customer: 'Alpine Ski House', items: 4, country: 'Austria', status: SHIPPED },
    { orderid: 'o2', number: 'WO-2202', customer: 'Tailspin Toys', items: 12, country: 'Germany', status: WAITING },
    { orderid: 'o3', number: 'WO-2203', customer: 'Proseware', items: 2, country: 'Slovakia', status: PACKED },
    { orderid: 'o4', number: 'WO-2204', customer: 'Northwind Traders', items: 7, country: 'Czechia', status: WAITING },
    { orderid: 'o5', number: 'WO-2205', customer: 'Litware', items: 1, country: 'Poland', status: WAITING },
    { orderid: 'o6', number: 'WO-2206', customer: 'Woodgrove Bank', items: 3, country: 'Hungary', status: SHIPPED },
]

export const createOrdersProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: ORDERS,
        metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'order' },
        columns: ORDER_COLUMNS,
    })
    provider.setSelectedRecordIds(['o2', 'o4'])
    return provider
}
`,lo=`import React from 'react'
import { DefaultButton, Icon, Stack, Text, Toggle, useTheme } from '@fluentui/react'
import { Grid, DatasetControl, IDatasetControl, IGrid, IRuntime } from '@talxis/base-controls'
import { createInvoicesProvider } from './invoices'

//stands in for calls to your servers
const wait = (ms: number) => new Promise<void>(resolve => setTimeout(resolve, ms))

const Status = (props: { name: string; runtime?: IRuntime }) => {
    const theme = useTheme()
    const status = props.runtime?.lifecycle.getStatus() ?? 'not drawn'
    const color = status === 'ready' ? theme.semanticColors.successIcon : status === 'failed' ? theme.semanticColors.errorIcon : theme.palette.neutralSecondary
    return <Stack aria-label={\`\${props.name} status\`} horizontal verticalAlign='center' tokens={{ childrenGap: 6 }}>
        <Icon iconName={status === 'ready' ? 'CompletedSolid' : status === 'failed' ? 'StatusErrorFull' : 'CircleRing'} styles={{ root: { color } }} />
        <Text>{props.name}: <b>{status}</b></Text>
    </Stack>
}

const GridExample = () => {
    const [isInvoicesUp, setIsInvoicesUp] = React.useState(true)
    const [isRatesUp, setIsRatesUp] = React.useState(false)
    const [control, setControl] = React.useState<IDatasetControl>()
    const [grid, setGrid] = React.useState<IGrid>()
    const [, setRevision] = React.useState(0)
    const rerender = () => setRevision(revision => revision + 1)

    const onSetup = (control: IDatasetControl) => {
        setControl(control)
        setGrid(undefined)
        control.lifecycle.events.addEventListener('onStatusChanged', rerender)
    }

    const onGridSetup = (grid: IGrid) => {
        setGrid(grid)
        grid.lifecycle.events.addEventListener('onStatusChanged', rerender)
    }

    const loadInvoices = async () => {
        await wait(500)
        if (!isInvoicesUp) {
            throw new Error('The invoice service did not answer.')
        }
        return { provider: createInvoicesProvider() }
    }

    const loadRates = async () => {
        await wait(300)
        if (!isRatesUp) {
            throw new Error('Exchange rates are not available right now.')
        }
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 16 }}>
            <Toggle label='Invoice service' inlineLabel onText='Up' offText='Down' checked={isInvoicesUp} onChange={(_, checked) => setIsInvoicesUp(!!checked)} />
            <Toggle label='Exchange rates' inlineLabel onText='Up' offText='Down' checked={isRatesUp} onChange={(_, checked) => setIsRatesUp(!!checked)} />
            <DefaultButton text='Reload' iconProps={{ iconName: 'Sync' }} disabled={!control} onClick={() => control!.reload()} />
        </Stack>
        <Stack horizontal wrap tokens={{ childrenGap: 24 }}>
            <Status name='Dataset control' runtime={control} />
            <Status name='Grid' runtime={grid} />
        </Stack>
        <DatasetControl.Root onSetup={onSetup} onLoad={loadInvoices}>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide onSetup={onGridSetup} onLoad={loadRates} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.End>
                    <DatasetControl.Pagination />
                </DatasetControl.Footer.End>
            </DatasetControl.Footer>
        </DatasetControl.Root>
    </Stack>
}
`,co=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

export const INVOICE_COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'supplier', displayName: 'Supplier', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'currency', displayName: 'Currency', dataType: DataTypes.SingleLineText, visualSizeFactor: 90 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.WholeNone, visualSizeFactor: 110 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

export const INVOICES = [
    { invoiceid: 'i1', number: 'INV-3051', supplier: 'Nordic Timber AB', currency: 'SEK', amount: 48200, due: '2026-12-15' },
    { invoiceid: 'i2', number: 'INV-3052', supplier: 'Alpen Metall GmbH', currency: 'EUR', amount: 12750, due: '2026-12-18' },
    { invoiceid: 'i3', number: 'INV-3053', supplier: 'Polska Tkanina', currency: 'PLN', amount: 23900, due: '2026-12-20' },
    { invoiceid: 'i4', number: 'INV-3054', supplier: 'Budapest Glass Kft.', currency: 'HUF', amount: 1480000, due: '2026-12-22' },
    { invoiceid: 'i5', number: 'INV-3055', supplier: 'Contoso Logistics', currency: 'USD', amount: 6400, due: '2027-01-05' },
    { invoiceid: 'i6', number: 'INV-3056', supplier: 'Moravian Steel', currency: 'CZK', amount: 312000, due: '2027-01-08' },
    { invoiceid: 'i7', number: 'INV-3057', supplier: 'Fabrikam Paints', currency: 'EUR', amount: 3150, due: '2027-01-12' },
]

export const createInvoicesProvider = () => new MemoryDataProvider({
    dataSource: INVOICES,
    metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice', QuickFindColumns: ['number', 'supplier'] },
    columns: INVOICE_COLUMNS,
    pageSize: 5,
})
`,mo=`import React from 'react'
import { createMemoryTaskChecklistModule, DatasetControl, IMemoryTaskChecklistItem, ITaskGridLoadResult, ITaskRuntime, MemoryTable, Panel, TASK_CHECKLIST_COLUMN_NAME, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { ITEMS } from './items'
import { ChecklistTaskStore } from './TaskStore'
import { TaskChecklist } from './TaskChecklist'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const items = new MemoryTable<IMemoryTaskChecklistItem>({ idKey: 'id', rows: ITEMS })

const taskModules = [createMemoryTaskChecklistModule({ items })]

interface IOpenedTask {
    taskId: string
    close: () => void
}

const GridExample = () => {
    const [opened, setOpened] = React.useState<IOpenedTask>()

    const openChecklist = (taskId: string) => new Promise<void>(close => setOpened({ taskId, close }))

    const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
        store: new ChecklistTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }, openChecklist),
        fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', endDate: 'due' },
        getViews: async () => [{ id: 'plan', name: 'Plan' }],
        getView: async () => ({
            columns: [{ name: 'subject', visualSizeFactor: 260 }, { name: TASK_CHECKLIST_COLUMN_NAME, visualSizeFactor: 120 }, { name: 'due', visualSizeFactor: 120 }],
        }),
    })

    const closeChecklist = () => {
        opened?.close()
        setOpened(undefined)
    }

    return <>
        <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} height='360px'>
            <DatasetControl.Body>
                <TaskGrid.Root defaultExpandedLevel={0} />
            </DatasetControl.Body>
        </TaskGrid.DatasetControl>
        <Panel isOpen={!!opened} headerText={opened && tasks.getRow(opened.taskId)?.subject} isLightDismiss onDismiss={closeChecklist}>
            {opened && <TaskChecklist taskId={opened.taskId} items={items} />}
        </Panel>
    </>
}
`,uo=`import React from 'react'
import { Checklist, DatasetControl, IChecklistFieldMapping, IMemoryTaskChecklistItem, MemoryTable, sortChecklistProvider } from '@talxis/base-controls'
import { DataTypes, IMemoryDataProviderOptions, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/base-controls/data'

const FIELD_MAPPING: IChecklistFieldMapping = { name: 'name', stackRank: 'stackrank', completed: 'iscompleted' }

const byRank = (left: IRecord, right: IRecord) => left.getValue('stackrank') < right.getValue('stackrank') ? -1 : 1

//keeps one task's items in the shared table, in the order the list shows them
class TaskItemsProvider extends MemoryDataProvider {
    private _taskId: string
    private _items: MemoryTable<IMemoryTaskChecklistItem>

    constructor(options: IMemoryDataProviderOptions, taskId: string, items: MemoryTable<IMemoryTaskChecklistItem>) {
        super(options)
        this._taskId = taskId
        this._items = items
    }

    public async onRecordSave(record: IRecord): Promise<IRecordSaveOperationResult> {
        const result = await super.onRecordSave(record)
        const others = this.getRecords().filter(item => item.getRecordId() !== record.getRecordId())
        const rows = [...others, record].sort(byRank).map(item => ({
            id: item.getRecordId(),
            taskId: this._taskId,
            name: item.getValue('name'),
            isCompleted: item.getValue('iscompleted') === '1',
        }))
        this._items.delete(this._items.getRows(row => row.taskId === this._taskId).map(row => row.id))
        this._items.insert(rows)
        return result
    }

    public async onRecordsDelete(recordIds: string[]) {
        this._items.delete(recordIds)
        return super.onRecordsDelete(recordIds)
    }
}

interface ITaskChecklistProps {
    taskId: string
    items: MemoryTable<IMemoryTaskChecklistItem>
}

export const TaskChecklist = (props: ITaskChecklistProps) => {
    const [provider] = React.useState(() => new TaskItemsProvider({
        dataSource: props.items.getRows(row => row.taskId === props.taskId).map((row, index) => ({
            itemid: row.id,
            name: row.name,
            iscompleted: row.isCompleted,
            stackrank: \`0|\${String((index + 1) * 10000).padStart(6, '0')}:\`,
        })),
        metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'checklistitem' },
        columns: [
            { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText },
            { name: 'iscompleted', displayName: 'Done', dataType: DataTypes.TwoOptions },
            { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
        ],
    }, props.taskId, props.items))

    return <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(provider, FIELD_MAPPING) })} height='320px'>
        <DatasetControl.Body>
            <Checklist.Root fieldMapping={FIELD_MAPPING} />
        </DatasetControl.Body>
    </DatasetControl.Root>
}
`,po=`import { IOpenTasksResult, MemoryTaskStore } from '@talxis/base-controls'

//opens a task's checklist in place of the memory store's alert
export class ChecklistTaskStore extends MemoryTaskStore {
    private _openChecklist: (taskId: string) => Promise<void>

    constructor(parameters: ConstructorParameters<typeof MemoryTaskStore>[0], openChecklist: (taskId: string) => Promise<void>) {
        super(parameters)
        this._openChecklist = openChecklist
    }

    //a result tells the grid the editor closed, so it reloads the task's checklist progress
    public async openTasks(taskIds: string[]): Promise<IOpenTasksResult> {
        await this._openChecklist(taskIds[0])
        return { success: true }
    }
}
`,yo=`import type { IMemoryTaskChecklistItem } from '@talxis/base-controls'

//each task's items, in their order
export const ITEMS: IMemoryTaskChecklistItem[] = [
    { id: 'b1', taskId: 'beds', name: 'Fresh linen on every bed', isCompleted: true },
    { id: 'b2', taskId: 'beds', name: 'Two pillows per guest', isCompleted: true },
    { id: 'b3', taskId: 'beds', name: 'Throw on the suites', isCompleted: true },
    { id: 'm1', taskId: 'minibar', name: 'Water and juices', isCompleted: true },
    { id: 'm2', taskId: 'minibar', name: 'Local snacks', isCompleted: false },
    { id: 'm3', taskId: 'minibar', name: 'Price list in every room', isCompleted: false },
    { id: 'k1', taskId: 'booking', name: 'Connect the room types', isCompleted: true },
    { id: 'k2', taskId: 'booking', name: 'Take a test booking', isCompleted: false },
    { id: 's1', taskId: 'staff', name: 'Check-in in under five minutes', isCompleted: false },
    { id: 's2', taskId: 'staff', name: 'Know the fire exits', isCompleted: false },
]
`,go=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'hoteltask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'hoteltask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'rooms', subject: 'Get the rooms ready', parentid: null, stackrank: '0|100000:', statecode: 0, due: day(11) },
    { taskid: 'beds', subject: 'Make up the beds', parentid: parent('rooms'), stackrank: '0|100000:', statecode: 0, due: day(8) },
    { taskid: 'minibar', subject: 'Stock the minibars', parentid: parent('rooms'), stackrank: '0|200000:', statecode: 0, due: day(11) },
    { taskid: 'front', subject: 'Open the front desk', parentid: null, stackrank: '0|200000:', statecode: 0, due: day(18) },
    { taskid: 'booking', subject: 'Set up the booking system', parentid: parent('front'), stackrank: '0|100000:', statecode: 0, due: day(15) },
    { taskid: 'staff', subject: 'Train the reception staff', parentid: parent('front'), stackrank: '0|200000:', statecode: 0, due: day(18) },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly' },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,ho=`import React from 'react'
import { createMemoryCustomColumnsModule, createTaskEditingModule, DatasetControl, ICustomColumnRow, ICustomColumnValuesRow, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { BUDGET, CUSTOM_COLUMNS, CUSTOM_VALUES, RISK } from './columns'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const customColumns = new MemoryTable<ICustomColumnRow>({ idKey: 'name', rows: CUSTOM_COLUMNS })
const customValues = new MemoryTable<ICustomColumnValuesRow>({ idKey: 'taskId', rows: CUSTOM_VALUES })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', endDate: 'due' },
    getViews: async () => [{ id: 'plan', name: 'Plan' }],
    getView: async () => ({
        columns: [{ name: 'subject', visualSizeFactor: 260 }, { name: BUDGET, visualSizeFactor: 120 }, { name: RISK, visualSizeFactor: 120 }, { name: 'due', visualSizeFactor: 120 }],
    }),
})

const taskModules = [createMemoryCustomColumnsModule({ columns: customColumns, values: customValues, enableCreation: true, enableDeletion: true })]
const gridModules = [createTaskEditingModule()]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} enableEditing height='540px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.EditColumns />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,ko=`import type { ICustomColumnRow, ICustomColumnValuesRow } from '@talxis/base-controls'
import { DatasetConstants } from '@talxis/base-controls/data'

//a custom column's full name ends with the suffix
export const BUDGET = 'budget' + DatasetConstants.CUSTOM_COLUMN_NAME_SUFFIX
export const RISK = 'risk' + DatasetConstants.CUSTOM_COLUMN_NAME_SUFFIX

export const CUSTOM_COLUMNS: ICustomColumnRow[] = [
    { name: 'budget', displayName: 'Budget', dataType: 'Currency', precision: 0 },
    { name: 'risk', displayName: 'Risk', dataType: 'OptionSet', options: ['Low', 'Medium', 'High'] },
    { name: 'supplier', displayName: 'Supplier', dataType: 'SingleLine.Text' },
]

//a choice holds the option's number, from 1
export const CUSTOM_VALUES: ICustomColumnValuesRow[] = [
    { taskId: 'stand', values: { [BUDGET]: 24000, [RISK]: 2 } },
    { taskId: 'design', values: { [BUDGET]: 4000, [RISK]: 1 } },
    { taskId: 'carpentry', values: { [BUDGET]: 14000, [RISK]: 3 } },
    { taskId: 'screens', values: { [BUDGET]: 6000, [RISK]: 2 } },
    { taskId: 'show', values: { [BUDGET]: 9000, [RISK]: 1 } },
    { taskId: 'brochures', values: { [BUDGET]: 2500, [RISK]: 1 } },
    { taskId: 'staff', values: { [BUDGET]: 6500, [RISK]: 2 } },
]
`,bo=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'fairtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'fairtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'stand', subject: 'Build the stand', parentid: null, stackrank: '0|100000:', statecode: 0, due: day(18) },
    { taskid: 'design', subject: 'Design the stand', parentid: parent('stand'), stackrank: '0|100000:', statecode: 0, due: day(8) },
    { taskid: 'carpentry', subject: 'Build the walls', parentid: parent('stand'), stackrank: '0|200000:', statecode: 0, due: day(15) },
    { taskid: 'screens', subject: 'Hire the screens', parentid: parent('stand'), stackrank: '0|300000:', statecode: 0, due: day(18) },
    { taskid: 'show', subject: 'Run the show', parentid: null, stackrank: '0|200000:', statecode: 0, due: day(25) },
    { taskid: 'brochures', subject: 'Print the brochures', parentid: parent('show'), stackrank: '0|100000:', statecode: 0, due: day(21) },
    { taskid: 'staff', subject: 'Staff the stand', parentid: parent('show'), stackrank: '0|200000:', statecode: 0, due: day(25) },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly' },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,So=`import React from 'react'
import { createFilteringModule, createMemoryLookupManyModule, createTaskEditingModule, DatasetControl, ILookupManyColumn, IMemoryLookupManyValues, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { PEOPLE, PERSON_COLUMNS, PERSON_METADATA, TAG_COLUMNS, TAG_METADATA, TAGS, VALUES } from './people'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const values = new MemoryTable<IMemoryLookupManyValues>({ idKey: 'taskId', rows: VALUES })

const sources = {
    person: { records: new MemoryTable({ idKey: 'personid', rows: PEOPLE }), metadata: PERSON_METADATA, columns: PERSON_COLUMNS },
    tag: { records: new MemoryTable({ idKey: 'tagid', rows: TAGS }), metadata: TAG_METADATA, columns: TAG_COLUMNS },
}

const columns: Record<string, ILookupManyColumn> = {
    assignedto: { displayName: 'People', entityName: 'person', appearance: { type: 'people' } },
    tags: { displayName: 'Tags', entityName: 'tag', appearance: { type: 'colorful' } },
}

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', endDate: 'due' },
    getViews: async () => [{ id: 'plan', name: 'Plan' }],
    getView: async () => ({
        columns: [{ name: 'subject', visualSizeFactor: 260 }, { name: 'assignedto', visualSizeFactor: 140 }, { name: 'tags', visualSizeFactor: 180 }, { name: 'due', visualSizeFactor: 120 }],
    }),
})

const taskModules = [createMemoryLookupManyModule({ sources, columns, values })]
const gridModules = [createTaskEditingModule(), createFilteringModule()]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} enableEditing height='480px'>
    <DatasetControl.Body>
        <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,fo=`import type { IMemoryLookupManyValues } from '@talxis/base-controls'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

export const PEOPLE: IRawRecord[] = [
    { personid: 'alba', name: 'Alba Reyes' },
    { personid: 'finn', name: 'Finn Walker' },
    { personid: 'mei', name: 'Mei Tanaka' },
    { personid: 'omar', name: 'Omar Haddad' },
    { personid: 'sofia', name: 'Sofia Rossi' },
]

export const PERSON_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name'] }
export const PERSON_COLUMNS: IColumn[] = [{ name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true }]

export const TAGS: IRawRecord[] = [
    { tagid: 'video', name: 'Video', color: '#8764b8' },
    { tagid: 'social', name: 'Social', color: '#0078d4' },
    { tagid: 'print', name: 'Print', color: '#ca5010' },
    { tagid: 'budget', name: 'Budget', color: '#107c10' },
    { tagid: 'urgent', name: 'Urgent', color: '#d13438' },
]

export const TAG_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'tagid', PrimaryNameAttribute: 'name', LogicalName: 'tag', QuickFindColumns: ['name'] }
export const TAG_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'color', displayName: 'Colour', dataType: 'SingleLine.Text' },
]

//a reference carries its record as data, which the pill takes its colour from
const references = (etn: string, rows: IRawRecord[], idKey: string) => (...ids: string[]) => ids.map(id => {
    const row = rows.find(candidate => candidate[idKey] === id)!
    return { id: { guid: id }, etn, name: row.name, data: row }
})
const people = references('person', PEOPLE, 'personid')
const tags = references('tag', TAGS, 'tagid')

export const VALUES: IMemoryLookupManyValues[] = [
    { taskId: 'plan', values: { assignedto: people('alba', 'finn'), tags: tags('budget') } },
    { taskId: 'audience', values: { assignedto: people('alba'), tags: tags('social') } },
    { taskId: 'budget', values: { assignedto: people('finn'), tags: tags('budget', 'urgent') } },
    { taskId: 'make', values: { assignedto: people('mei', 'omar', 'sofia'), tags: tags('video', 'print') } },
    { taskId: 'video', values: { assignedto: people('mei', 'omar'), tags: tags('video') } },
    { taskId: 'posts', values: { assignedto: people('sofia'), tags: tags('social') } },
    { taskId: 'flyers', values: { assignedto: people('omar'), tags: tags('print') } },
    { taskId: 'run', values: { assignedto: people('alba'), tags: tags('social', 'video') } },
    { taskId: 'launch', values: { assignedto: people('alba', 'mei', 'sofia', 'finn'), tags: tags('social', 'urgent') } },
    { taskId: 'report', values: { assignedto: people('finn'), tags: tags('budget') } },
]
`,vo=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'campaigntask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'campaigntask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'plan', subject: 'Plan the campaign', parentid: null, stackrank: '0|100000:', statecode: 0, due: day(9) },
    { taskid: 'audience', subject: 'Pick the audience', parentid: parent('plan'), stackrank: '0|100000:', statecode: 0, due: day(4) },
    { taskid: 'budget', subject: 'Agree the budget', parentid: parent('plan'), stackrank: '0|200000:', statecode: 0, due: day(9) },
    { taskid: 'make', subject: 'Make the content', parentid: null, stackrank: '0|200000:', statecode: 0, due: day(23) },
    { taskid: 'video', subject: 'Shoot the video', parentid: parent('make'), stackrank: '0|100000:', statecode: 0, due: day(16) },
    { taskid: 'posts', subject: 'Write the social posts', parentid: parent('make'), stackrank: '0|200000:', statecode: 0, due: day(18) },
    { taskid: 'flyers', subject: 'Print the flyers', parentid: parent('make'), stackrank: '0|300000:', statecode: 0, due: day(23) },
    { taskid: 'run', subject: 'Run the campaign', parentid: null, stackrank: '0|300000:', statecode: 0, due: day(35) },
    { taskid: 'launch', subject: 'Launch on all channels', parentid: parent('run'), stackrank: '0|100000:', statecode: 0, due: day(28) },
    { taskid: 'report', subject: 'Report the results', parentid: parent('run'), stackrank: '0|200000:', statecode: 0, due: day(35) },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly' },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,Co=`import React from 'react'
import dayjs from 'dayjs'
import { createTaskEditingModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid, createLibraryModule, createTaskTooltipModule, IGantt, TaskGantt } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createTaskTooltipModule()]

const colourBars = (gantt: IGantt) => {
    gantt.tasks.hooks.task.add((task, { record }) => {
        const isDone = Number(record.getValue('done')) === 100
        const isLate = !isDone && dayjs(record.getValue('due')).isBefore(dayjs(), 'day')
        task.color = isDone ? '#107c10' : isLate ? '#d13438' : undefined
    })
}

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} enableEditing height='480px'>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={70}>
            <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt.Root modules={ganttModules} onSetup={colourBars} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,To=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'festivaltask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'festivaltask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'site', subject: 'Book the site', parentid: null, stackrank: '0|100000:', statecode: 0, start: day(0), due: day(6), done: 100 },
    { taskid: 'permit', subject: 'Get the permit', parentid: parent('site'), stackrank: '0|100000:', statecode: 0, start: day(0), due: day(3), done: 100 },
    { taskid: 'stage', subject: 'Hire the stage', parentid: parent('site'), stackrank: '0|200000:', statecode: 0, start: day(3), due: day(6), done: 100 },
    { taskid: 'acts', subject: 'Line up the acts', parentid: null, stackrank: '0|200000:', statecode: 0, start: day(4), due: day(15), done: 50 },
    { taskid: 'headliner', subject: 'Sign the headliner', parentid: parent('acts'), stackrank: '0|100000:', statecode: 0, start: day(4), due: day(8), done: 80 },
    { taskid: 'local', subject: 'Book the local bands', parentid: parent('acts'), stackrank: '0|200000:', statecode: 0, start: day(7), due: day(10), done: 60 },
    { taskid: 'food', subject: 'Choose the food trucks', parentid: parent('acts'), stackrank: '0|300000:', statecode: 0, start: day(12), due: day(15), done: 0 },
    { taskid: 'tickets', subject: 'Sell the tickets', parentid: null, stackrank: '0|300000:', statecode: 0, start: day(9), due: day(25), done: 10 },
    { taskid: 'site2', subject: 'Open the ticket shop', parentid: parent('tickets'), stackrank: '0|100000:', statecode: 0, start: day(9), due: day(10), done: 40 },
    { taskid: 'posters', subject: 'Put up the posters', parentid: parent('tickets'), stackrank: '0|200000:', statecode: 0, start: day(14), due: day(25), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 230 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 110, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,xo=`import React from 'react'
import { createTaskEditingModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid, createBarDraggingModule, createLibraryModule, TaskGantt } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { taskMenuModule } from './taskMenu'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), taskMenuModule]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} enableCreation enableEditing enableDeletion height='480px'>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={70}>
            <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt.Root modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,wo=`import React from 'react'
import { ContextualMenu, IGanttModule, useGantt, useGanttService } from '@talxis/base-controls'
import { DirectionalHint, IContextualMenuItem } from '@fluentui/react'

declare module '@talxis/base-controls' {
    interface IGanttModuleMap {
        taskMenu: void
    }
}

interface IMenuTarget {
    taskId: string
    left: number
    top: number
}

const TaskMenu = () => {
    const gantt = useGantt()
    const chart = useGanttService('chart')
    const grid = useGanttService('grid')
    const [target, setTarget] = React.useState<IMenuTarget>()

    React.useEffect(() => {
        if (!chart) {
            return
        }
        const eventId = chart.attachEvent('onContextMenu', (taskId, _linkId, event) => {
            if (taskId) {
                const { clientX, clientY } = event as MouseEvent
                event.preventDefault()
                setTarget({ taskId: String(taskId), left: clientX, top: clientY })
            }
            return true
        })
        return () => chart.detachEvent(eventId)
    }, [chart])

    const record = target && gantt.tasks.getRecord(target.taskId)
    if (!target || !record || !grid) {
        return null
    }
    const taskRuntime = gantt.getTaskRuntime()
    const items: IContextualMenuItem[] = [
        { key: 'subtask', text: 'Add a subtask', iconProps: { iconName: 'Add' }, onClick: () => { taskRuntime.tasks.create(target.taskId, { position: 'last' }) } },
        { key: 'done', text: 'Mark as done', iconProps: { iconName: 'CheckMark' }, disabled: Number(record.getValue('done')) === 100, onClick: () => { grid.fields.get(record, 'done').setValue(100) } },
        { key: 'delete', text: 'Delete', iconProps: { iconName: 'Delete' }, onClick: () => { taskRuntime.tasks.delete([target.taskId]) } },
    ]
    return <ContextualMenu target={{ left: target.left, top: target.top }} directionalHint={DirectionalHint.bottomLeftEdge} items={items} onDismiss={() => setTarget(undefined)} />
}

//a surface is drawn inside the Gantt, where its hooks can reach it
export const taskMenuModule: IGanttModule<'taskMenu'> = {
    name: 'taskMenu',
    onLoad: gantt => {
        gantt.hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'taskMenu', onRender: () => <TaskMenu /> })
        })
    },
}
`,Do=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'runtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'runtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'route', subject: 'Plan the route', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Grace Oduya', start: day(0), due: day(9), done: 60 },
    { taskid: 'map', subject: 'Map the 10 km loop', parentid: parent('route'), stackrank: '0|100000:', statecode: 0, owner: 'Grace Oduya', start: day(0), due: day(3), done: 100 },
    { taskid: 'council', subject: 'Ask the council', parentid: parent('route'), stackrank: '0|200000:', statecode: 0, owner: 'Felix Braun', start: day(4), due: day(9), done: 30 },
    { taskid: 'runners', subject: 'Sign up runners', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Felix Braun', start: day(7), due: day(21), done: 20 },
    { taskid: 'signup', subject: 'Open the sign-up page', parentid: parent('runners'), stackrank: '0|100000:', statecode: 0, owner: 'Felix Braun', start: day(7), due: day(9), done: 100 },
    { taskid: 'schools', subject: 'Visit the schools', parentid: parent('runners'), stackrank: '0|200000:', statecode: 0, owner: 'Grace Oduya', start: day(10), due: day(16), done: 0 },
    { taskid: 'bibs', subject: 'Print the bibs', parentid: parent('runners'), stackrank: '0|300000:', statecode: 0, owner: 'Felix Braun', start: day(17), due: day(21), done: 0 },
    { taskid: 'day', subject: 'Race day', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Grace Oduya', start: day(22), due: day(28), done: 0 },
    { taskid: 'marshals', subject: 'Brief the marshals', parentid: parent('day'), stackrank: '0|100000:', statecode: 0, owner: 'Grace Oduya', start: day(22), due: day(25), done: 0 },
    { taskid: 'start', subject: 'Start the race', parentid: parent('day'), stackrank: '0|200000:', statecode: 0, owner: 'Grace Oduya', start: null, due: day(28), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,_o=`import React from 'react'
import { createTaskEditingModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid, createBarDraggingModule, createLibraryModule, TaskGantt } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { PLAN_START, TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { createChartTextModule } from './chartText'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createChartTextModule(PLAN_START)]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} enableEditing height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <TaskGantt.ZoomSlider />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={70}>
            <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt.Root modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,Ro=`import dayjs from 'dayjs'
import type { IGanttModule } from '@talxis/base-controls'

declare module '@talxis/base-controls' {
    interface IGanttModuleMap {
        chartText: void
    }
}

const escape = (text: string) => text.replace(/[&<>"]/g, char => \`&#\${char.charCodeAt(0)};\`)

export const createChartTextModule = (planStart: string): IGanttModule<'chartText'> => ({
    name: 'chartText',
    onLoad: gantt => {
        gantt.tasks.hooks.task.add((task, { record }) => {
            task.owner = record.getFormattedValue('owner')
        })
        gantt.hooks.chartConfig.add(chart => {
            chart.templates.rightside_text = (start, end, task) => task.owner ? \`<span class="owner">\${escape(task.owner)}</span>\` : ''
        })
        gantt.zooming.hooks.scaleLabel.add((result, { date, unit, step }) => {
            const week = Math.round(dayjs(date).diff(planStart, 'day') / 7) + 1
            if (unit === 'week' && week >= 1) {
                result.label = step === 1 ? \`Week \${week}\` : \`Weeks \${week}–\${week + step - 1}\`
            }
        })
        gantt.theme.hooks.styles.add((result, theme) => {
            result.styles.push({ '.owner': { color: theme.palette.neutralSecondary, fontSize: 12 } })
        })
    },
})
`,Io=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
export const PLAN_START = dayjs().startOf('week').add(1, 'day').subtract(1, 'week').format('YYYY-MM-DD')
const day = (offset: number) => dayjs(PLAN_START).add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'roadtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'roadtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'survey', subject: 'Survey the road', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Ivan Petrov', start: day(0), due: day(4), done: 100 },
    { taskid: 'traffic', subject: 'Plan the diversions', parentid: parent('survey'), stackrank: '0|100000:', statecode: 0, owner: 'Ivan Petrov', start: day(0), due: day(2), done: 100 },
    { taskid: 'notices', subject: 'Post the notices', parentid: parent('survey'), stackrank: '0|200000:', statecode: 0, owner: 'Mona Haddad', start: day(3), due: day(4), done: 100 },
    { taskid: 'dig', subject: 'Dig up the old surface', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Mona Haddad', start: day(7), due: day(18), done: 40 },
    { taskid: 'north', subject: 'North lane', parentid: parent('dig'), stackrank: '0|100000:', statecode: 0, owner: 'Mona Haddad', start: day(7), due: day(11), done: 80 },
    { taskid: 'south', subject: 'South lane', parentid: parent('dig'), stackrank: '0|200000:', statecode: 0, owner: 'Pete Walsh', start: day(14), due: day(18), done: 0 },
    { taskid: 'lay', subject: 'Lay the new surface', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Pete Walsh', start: day(21), due: day(32), done: 0 },
    { taskid: 'asphalt', subject: 'Lay the asphalt', parentid: parent('lay'), stackrank: '0|100000:', statecode: 0, owner: 'Pete Walsh', start: day(21), due: day(28), done: 0 },
    { taskid: 'lines', subject: 'Paint the lines', parentid: parent('lay'), stackrank: '0|200000:', statecode: 0, owner: 'Mona Haddad', start: day(29), due: day(32), done: 0 },
    { taskid: 'reopen', subject: 'Reopen the road', parentid: parent('lay'), stackrank: '0|300000:', statecode: 0, owner: 'Ivan Petrov', start: null, due: day(32), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,No=`import React from 'react'
import { createTaskEditingModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid, createBarDraggingModule, createLibraryModule, createTaskTooltipModule, TaskGantt } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { TaskCard } from './TaskCard'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [
    createLibraryModule(),
    createBarDraggingModule(),
    createTaskTooltipModule({ statusColumnName: 'status', components: { onRender: () => <TaskCard /> } }),
]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} enableEditing height='440px'>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={70}>
            <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt.Root modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,Eo=`import React from 'react'
import { TaskGantt } from '@talxis/base-controls'

export const TaskCard = () => <TaskGantt.TaskTooltip.Callout>
    <TaskGantt.TaskTooltip.Header />
    <TaskGantt.TaskTooltip.Ui.Body>
        <TaskGantt.TaskTooltip.FieldList>
            <TaskGantt.TaskTooltip.Field columnName='owner' iconName='Contact' />
            <TaskGantt.TaskTooltip.Field columnName='reviewer' iconName='ReviewSolid' />
            <TaskGantt.TaskTooltip.Progress />
        </TaskGantt.TaskTooltip.FieldList>
    </TaskGantt.TaskTooltip.Ui.Body>
    <TaskGantt.TaskTooltip.Ui.Footer>
        <TaskGantt.TaskTooltip.FieldList>
            <TaskGantt.TaskTooltip.DateRange />
        </TaskGantt.TaskTooltip.FieldList>
    </TaskGantt.TaskTooltip.Ui.Footer>
</TaskGantt.TaskTooltip.Callout>
`,Po=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'issuetask', name: '' }]

const STATUSES = [
    { Value: 1, Label: 'Not started', Color: '#8a8886' },
    { Value: 2, Label: 'In progress', Color: '#0078d4' },
    { Value: 3, Label: 'Blocked', Color: '#d13438' },
    { Value: 4, Label: 'Done', Color: '#107c10' },
]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'issuetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'features', subject: 'Write the features', parentid: null, stackrank: '0|100000:', statecode: 0, status: 2, owner: 'Clara Voss', reviewer: 'Ben Ellis', start: day(0), due: day(11), done: 70 },
    { taskid: 'cover', subject: 'Cover story', parentid: parent('features'), stackrank: '0|100000:', statecode: 0, status: 4, owner: 'Clara Voss', reviewer: 'Ben Ellis', start: day(0), due: day(6), done: 100 },
    { taskid: 'interview', subject: 'Chef interview', parentid: parent('features'), stackrank: '0|200000:', statecode: 0, status: 3, owner: 'Ama Boateng', reviewer: 'Clara Voss', start: day(4), due: day(11), done: 40 },
    { taskid: 'photos', subject: 'Shoot the photos', parentid: null, stackrank: '0|200000:', statecode: 0, status: 2, owner: 'Ama Boateng', reviewer: 'Ben Ellis', start: day(7), due: day(16), done: 20 },
    { taskid: 'studio', subject: 'Food in the studio', parentid: parent('photos'), stackrank: '0|100000:', statecode: 0, status: 2, owner: 'Ama Boateng', reviewer: 'Clara Voss', start: day(7), due: day(11), done: 40 },
    { taskid: 'location', subject: 'Portraits on location', parentid: parent('photos'), stackrank: '0|200000:', statecode: 0, status: 1, owner: 'Ama Boateng', reviewer: 'Clara Voss', start: day(14), due: day(16), done: 0 },
    { taskid: 'press', subject: 'Go to press', parentid: null, stackrank: '0|300000:', statecode: 0, status: 1, owner: 'Ben Ellis', reviewer: 'Clara Voss', start: day(17), due: day(25), done: 0 },
    { taskid: 'layout', subject: 'Lay out the pages', parentid: parent('press'), stackrank: '0|100000:', statecode: 0, status: 1, owner: 'Ben Ellis', reviewer: 'Ama Boateng', start: day(17), due: day(22), done: 0 },
    { taskid: 'proofs', subject: 'Check the proofs', parentid: parent('press'), stackrank: '0|200000:', statecode: 0, status: 1, owner: 'Clara Voss', reviewer: 'Ben Ellis', start: day(23), due: day(25), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 240 },
    { name: 'status', displayName: 'Status', dataType: 'OptionSet', visualSizeFactor: 120, metadata: { OptionSet: STATUSES } },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 120 },
    { name: 'reviewer', displayName: 'Reviewer', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 110 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 110 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 120, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,Lo=`import React from 'react'
import { createTaskEditingModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid, createBarDraggingModule, createLibraryModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, IGantt, IMemoryMarker, IMemoryNonWorkingDay, TaskGantt } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { DAYS_OFF, FIT_OUT_DAYS, MARKERS } from './calendar'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const markers = new MemoryTable<IMemoryMarker>({ idKey: 'id', rows: MARKERS })
const daysOff = new MemoryTable<IMemoryNonWorkingDay>({ idKey: 'id', rows: DAYS_OFF })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [
    createLibraryModule(),
    createBarDraggingModule(),
    createMemoryMarkersModule({ markers }),
    createMemoryNonWorkingDaysModule({ nonWorkingDays: daysOff }),
]

const showTheFitOut = (gantt: IGantt) => {
    gantt.zooming.zoomToRange(FIT_OUT_DAYS)
}

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} enableEditing height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <TaskGantt.ZoomSlider />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <TaskGrid.DatasetControl.Settings />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={70}>
            <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt.Root modules={ganttModules} onReady={showTheFitOut} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,Mo=`import dayjs from 'dayjs'
import type { IMemoryMarker, IMemoryNonWorkingDay } from '@talxis/base-controls'

const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')

export const MARKERS: IMemoryMarker[] = [
    { id: 'worktops', text: 'Worktops arrive', date: day(14), color: '#107c10' },
    { id: 'inspection', text: 'Gas inspection', date: day(19), color: '#8764b8' },
]

export const DAYS_OFF: IMemoryNonWorkingDay[] = [
    { id: 'holiday', date: day(10), description: 'Fitters on holiday' },
    { id: 'christmas', date: '2025-12-24', endDate: '2025-12-26', description: 'Christmas', recurrence: 'FREQ=YEARLY' },
]

export const FIT_OUT_DAYS = { start: dayjs(day(7)).toDate(), end: dayjs(day(15)).toDate() }
`,Fo=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'kitchentask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'kitchentask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'strip', subject: 'Strip out', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Pavel Bartos', start: day(0), due: day(4), done: 90 },
    { taskid: 'units', subject: 'Remove the old units', parentid: parent('strip'), stackrank: '0|100000:', statecode: 0, owner: 'Pavel Bartos', start: day(0), due: day(2), done: 100 },
    { taskid: 'rewire', subject: 'Rewire the sockets', parentid: parent('strip'), stackrank: '0|200000:', statecode: 0, owner: 'Kim Larsen', start: day(3), due: day(4), done: 80 },
    { taskid: 'fit', subject: 'Fit the kitchen', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Pavel Bartos', start: day(7), due: day(18), done: 30 },
    { taskid: 'cabinets', subject: 'Fit the cabinets', parentid: parent('fit'), stackrank: '0|100000:', statecode: 0, owner: 'Pavel Bartos', start: day(7), due: day(9), done: 70 },
    { taskid: 'worktops', subject: 'Fit the worktops', parentid: parent('fit'), stackrank: '0|200000:', statecode: 0, owner: 'Pavel Bartos', start: day(14), due: day(16), done: 0 },
    { taskid: 'tiles', subject: 'Tile the walls', parentid: parent('fit'), stackrank: '0|300000:', statecode: 0, owner: 'Kim Larsen', start: day(17), due: day(18), done: 0 },
    { taskid: 'finish', subject: 'Finish off', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Kim Larsen', start: day(21), due: day(25), done: 0 },
    { taskid: 'paint', subject: 'Paint the walls', parentid: parent('finish'), stackrank: '0|100000:', statecode: 0, owner: 'Kim Larsen', start: day(21), due: day(23), done: 0 },
    { taskid: 'handover', subject: 'Hand over the keys', parentid: parent('finish'), stackrank: '0|200000:', statecode: 0, owner: 'Pavel Bartos', start: null, due: day(25), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,Ao=`import React from 'react'
import { createMemoryDependenciesModule, createTaskEditingModule, DatasetControl, ITaskDependency, ITaskGridLoadResult, ITaskRuntime, MemoryTable, TaskGrid, createBarDraggingModule, createLibraryModule, createLinksModule, createTaskTooltipModule, TaskGantt } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { DEPENDENCIES } from './dependencies'
import { SchedulingTaskStore } from './scheduling'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const dependencies = new MemoryTable<ITaskDependency>({ idKey: 'id', rows: DEPENDENCIES })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new SchedulingTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }, dependencies),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const taskModules = [createMemoryDependenciesModule({ dependencies })]
const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createLinksModule(), createTaskTooltipModule()]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} enableEditing height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <TaskGantt.ZoomSlider />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={70}>
            <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt.Root modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,Oo=`import type { ITaskDependency } from '@talxis/base-controls'

export const DEPENDENCIES: ITaskDependency[] = [
    { id: 'lease-movers', predecessorTaskId: 'lease', successorTaskId: 'movers', type: 'finishToStart' },
    { id: 'movers-desks', predecessorTaskId: 'movers', successorTaskId: 'desks', type: 'finishToStart' },
    { id: 'desks-furniture', predecessorTaskId: 'desks', successorTaskId: 'furniture', type: 'finishToStart' },
    { id: 'archive-furniture', predecessorTaskId: 'archive', successorTaskId: 'furniture', type: 'finishToStart' },
    { id: 'furniture-network', predecessorTaskId: 'furniture', successorTaskId: 'network', type: 'finishToStart' },
    { id: 'network-firstday', predecessorTaskId: 'network', successorTaskId: 'firstday', type: 'finishToStart' },
]
`,Go=`import dayjs from 'dayjs'
import { IMemoryTaskStoreParameters, ITaskChanges, ITaskDependency, MemoryTable, MemoryTaskStore } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'

const parentOf = (task: IRawRecord): string | undefined => task.parentid?.[0]?.id.guid
const toDay = (date: unknown) => date ? dayjs(date as string).format('YYYY-MM-DD') : undefined

/** Tasks in memory that a server reschedules: waiting tasks are pushed and parents span their subtasks. */
export class SchedulingTaskStore extends MemoryTaskStore {
    private _dependencies: MemoryTable<ITaskDependency>

    constructor(parameters: IMemoryTaskStoreParameters, dependencies: MemoryTable<ITaskDependency>) {
        super(parameters)
        this._dependencies = dependencies
    }

    public async synchronize(): Promise<ITaskChanges> {
        const changed = new Set([...this._pushWaitingTasks(), ...this._rollUpParents()])
        return { updatedRecords: [...changed].map(taskId => this._parameters.tasks.getRow(taskId)!) }
    }

    private _pushWaitingTasks(): string[] {
        const { tasks } = this._parameters
        const moved: string[] = []
        let isSettled = false
        while (!isSettled) {
            isSettled = true
            for (const { predecessorTaskId, successorTaskId } of this._dependencies.getRows(row => row.type === 'finishToStart')) {
                const predecessor = tasks.getRow(predecessorTaskId)
                const successor = tasks.getRow(successorTaskId)
                const successorStart = successor?.start ?? successor?.due
                if (!predecessor?.due || !successor || !successorStart) {
                    continue
                }
                const days = dayjs(predecessor.due).add(1, 'day').startOf('day').diff(dayjs(successorStart).startOf('day'), 'day')
                if (days > 0) {
                    const shift = (date: unknown) => date ? dayjs(date as string).add(days, 'day').format('YYYY-MM-DD') : date
                    tasks.update(successorTaskId, { start: shift(successor.start), due: shift(successor.due) })
                    moved.push(successorTaskId)
                    isSettled = false
                }
            }
        }
        return moved
    }

    private _rollUpParents(): string[] {
        const { tasks } = this._parameters
        const rows = tasks.getRows()
        const changed: string[] = []
        for (const parent of rows.filter(row => rows.some(child => parentOf(child) === row.taskid))) {
            const children = rows.filter(child => parentOf(child) === parent.taskid)
            const starts = children.map(child => toDay(child.start ?? child.due)).filter(Boolean).sort()
            const dues = children.map(child => toDay(child.due)).filter(Boolean).sort()
            const done = Math.round(children.reduce((sum, child) => sum + Number(child.done ?? 0), 0) / children.length)
            const rollUp = { start: starts[0] ?? parent.start, due: dues[dues.length - 1] ?? parent.due, done }
            if (rollUp.start !== toDay(parent.start) || rollUp.due !== toDay(parent.due) || rollUp.done !== Number(parent.done)) {
                tasks.update(parent.taskid, rollUp)
                changed.push(parent.taskid)
            }
        }
        return changed
    }
}
`,Vo=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'movetask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'movetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'prepare', subject: 'Prepare the move', parentid: null, stackrank: '0|100000:', statecode: 0, start: day(0), due: day(4), done: 100 },
    { taskid: 'lease', subject: 'Sign the new lease', parentid: parent('prepare'), stackrank: '0|100000:', statecode: 0, start: day(0), due: day(2), done: 100 },
    { taskid: 'movers', subject: 'Book the movers', parentid: parent('prepare'), stackrank: '0|200000:', statecode: 0, start: day(3), due: day(4), done: 100 },
    { taskid: 'pack', subject: 'Pack up', parentid: null, stackrank: '0|200000:', statecode: 0, start: day(7), due: day(11), done: 45 },
    { taskid: 'desks', subject: 'Pack the desks', parentid: parent('pack'), stackrank: '0|100000:', statecode: 0, start: day(7), due: day(10), done: 60 },
    { taskid: 'archive', subject: 'Archive old files', parentid: parent('pack'), stackrank: '0|200000:', statecode: 0, start: day(8), due: day(11), done: 30 },
    { taskid: 'movein', subject: 'Move in', parentid: null, stackrank: '0|300000:', statecode: 0, start: day(14), due: day(21), done: 0 },
    { taskid: 'furniture', subject: 'Move the furniture', parentid: parent('movein'), stackrank: '0|100000:', statecode: 0, start: day(14), due: day(15), done: 0 },
    { taskid: 'network', subject: 'Set up the network', parentid: parent('movein'), stackrank: '0|200000:', statecode: 0, start: day(16), due: day(18), done: 0 },
    { taskid: 'firstday', subject: 'First day in the new office', parentid: parent('movein'), stackrank: '0|300000:', statecode: 0, start: null, due: day(21), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 230 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 110, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,Bo=`import React from 'react'
import { MessageBar, Stack } from '@fluentui/react'
import { createRowSelectionModule, createTaskEditingModule, DatasetControl, IDatasetControl, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, TaskGrid, createBarDraggingModule, createLibraryModule, createTaskDrawingModule, createTaskSelectionModule, TaskGantt } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' })]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createTaskDrawingModule(), createTaskSelectionModule()]

const GridExample = () => {
    const [selected, setSelected] = React.useState('nothing')

    const onSetup = (control: IDatasetControl<ITaskViewData>) => {
        control.modules.observe('taskRuntime', taskRuntime => taskRuntime.services.observe('provider', provider =>
            provider.addEventListener('onRecordsSelected', () => {
                const subjects = provider.getSelectedRecordIds().map(id => provider.getRecordsMap()[id]?.getValue('subject'))
                setSelected(subjects.length > 0 ? subjects.join(', ') : 'nothing')
            })))
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <TaskGrid.DatasetControl onLoad={loadTasks} onSetup={onSetup} enableCreation enableEditing height='560px'>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <TaskGantt.ZoomSlider />
                </DatasetControl.Header.Start>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <TaskGantt.Split defaultGanttSize={70}>
                    <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
                    <TaskGantt.Root modules={ganttModules} />
                </TaskGantt.Split>
            </DatasetControl.Body>
        </TaskGrid.DatasetControl>
        <MessageBar>Selected: {selected}</MessageBar>
    </Stack>
}
`,Uo=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'launchtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'launchtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'product', subject: 'Finish the product', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Noah Berg', start: day(0), due: day(11), done: 70 },
    { taskid: 'firmware', subject: 'Freeze the firmware', parentid: parent('product'), stackrank: '0|100000:', statecode: 0, owner: 'Noah Berg', start: day(0), due: day(6), done: 100 },
    { taskid: 'packaging', subject: 'Approve the packaging', parentid: parent('product'), stackrank: '0|200000:', statecode: 0, owner: 'Elif Demir', start: day(7), due: day(11), done: 40 },
    { taskid: 'market', subject: 'Tell the market', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Elif Demir', start: day(14), due: day(25), done: 0 },
    { taskid: 'reviews', subject: 'Send review units', parentid: parent('market'), stackrank: '0|100000:', statecode: 0, owner: 'Elif Demir', start: day(14), due: day(18), done: 0 },
    { taskid: 'press', subject: 'Write the press release', parentid: parent('market'), stackrank: '0|200000:', statecode: 0, owner: 'Noah Berg', start: null, due: null, done: 0 },
    { taskid: 'ads', subject: 'Run the launch ads', parentid: parent('market'), stackrank: '0|300000:', statecode: 0, owner: 'Elif Demir', start: day(21), due: day(25), done: 0 },
    { taskid: 'ship', subject: 'Ship to stores', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Noah Berg', start: day(21), due: day(28), done: 0 },
    { taskid: 'stores', subject: 'Stock the partner stores', parentid: parent('ship'), stackrank: '0|100000:', statecode: 0, owner: 'Noah Berg', start: day(21), due: day(27), done: 0 },
    { taskid: 'golive', subject: 'Launch day', parentid: parent('ship'), stackrank: '0|200000:', statecode: 0, owner: 'Elif Demir', start: null, due: day(28), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,Ho=`import React from 'react'
import { createMemoryProjectModule, createTaskEditingModule, DatasetControl, IMemoryProject, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid, createBarDraggingModule, createLibraryModule, createMarkersModule, TaskGantt } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { PROJECTS } from './project'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const projects = new MemoryTable<IMemoryProject>({ idKey: 'id', rows: PROJECTS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const taskModules = [createMemoryProjectModule({ projects, projectId: 'app' })]
const gridModules = [createTaskEditingModule()]
//marks today and the project's start and end
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createMarkersModule({ project: { color: '#8764b8', lineStyle: 'solid' } })]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} enableEditing height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <TaskGantt.ZoomSlider />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <TaskGrid.DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={70}>
            <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
            <TaskGantt.Root modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,zo=`import dayjs from 'dayjs'
import type { IMemoryProject } from '@talxis/base-controls'

//the project started last Monday and has four weeks
const monday = dayjs().startOf('week').add(1, 'day').subtract(1, 'week')

export const PROJECTS: IMemoryProject[] = [
    { id: 'app', name: 'App 2.0', startDate: monday.format('YYYY-MM-DD'), endDate: monday.add(4, 'week').format('YYYY-MM-DD') },
]
`,Wo=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'apptask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'apptask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'design', subject: 'Design the new screens', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Chloe Martin', start: day(0), due: day(9), done: 80 },
    { taskid: 'flows', subject: 'Sketch the flows', parentid: parent('design'), stackrank: '0|100000:', statecode: 0, owner: 'Chloe Martin', start: day(0), due: day(3), done: 100 },
    { taskid: 'mockups', subject: 'Polish the mock-ups', parentid: parent('design'), stackrank: '0|200000:', statecode: 0, owner: 'Chloe Martin', start: day(4), due: day(9), done: 60 },
    { taskid: 'build', subject: 'Build the release', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Daniel Okafor', start: day(7), due: day(24), done: 20 },
    { taskid: 'ios', subject: 'Build for iOS', parentid: parent('build'), stackrank: '0|100000:', statecode: 0, owner: 'Daniel Okafor', start: day(7), due: day(18), done: 30 },
    { taskid: 'android', subject: 'Build for Android', parentid: parent('build'), stackrank: '0|200000:', statecode: 0, owner: 'Yuki Sato', start: day(9), due: day(21), done: 20 },
    { taskid: 'beta', subject: 'Run the beta', parentid: parent('build'), stackrank: '0|300000:', statecode: 0, owner: 'Yuki Sato', start: day(21), due: day(24), done: 0 },
    { taskid: 'review', subject: 'Pass the store review', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Daniel Okafor', start: day(28), due: day(31), done: 0 },
    { taskid: 'launch', subject: 'Release to the stores', parentid: null, stackrank: '0|400000:', statecode: 0, owner: 'Daniel Okafor', start: null, due: day(32), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,jo=`import React from 'react'
import { createTaskEditingModule, DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

//a task is active while its statecode is 0
const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', stateCode: 'statecode', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} enableEditing height='500px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <TaskGrid.DatasetControl.Settings />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,Ko=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'housetask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'housetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'ground', subject: 'Groundworks', parentid: null, stackrank: '0|100000:', statecode: 1, owner: 'Erik Holm', start: day(0), due: day(9), done: 100 },
    { taskid: 'dig', subject: 'Dig the foundations', parentid: parent('ground'), stackrank: '0|100000:', statecode: 1, owner: 'Erik Holm', start: day(0), due: day(4), done: 100 },
    { taskid: 'pour', subject: 'Pour the slab', parentid: parent('ground'), stackrank: '0|200000:', statecode: 1, owner: 'Erik Holm', start: day(7), due: day(9), done: 100 },
    { taskid: 'shell', subject: 'Build the shell', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Nina Kowal', start: day(10), due: day(25), done: 30 },
    { taskid: 'walls', subject: 'Raise the walls', parentid: parent('shell'), stackrank: '0|100000:', statecode: 1, owner: 'Nina Kowal', start: day(10), due: day(16), done: 100 },
    { taskid: 'roof', subject: 'Put on the roof', parentid: parent('shell'), stackrank: '0|200000:', statecode: 0, owner: 'Nina Kowal', start: day(17), due: day(22), done: 0 },
    { taskid: 'windows', subject: 'Fit the windows', parentid: parent('shell'), stackrank: '0|300000:', statecode: 0, owner: 'Erik Holm', start: day(22), due: day(25), done: 0 },
    { taskid: 'inside', subject: 'Fit out inside', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Nina Kowal', start: day(28), due: day(42), done: 0 },
    { taskid: 'wiring', subject: 'Wire the house', parentid: parent('inside'), stackrank: '0|100000:', statecode: 0, owner: 'Erik Holm', start: day(28), due: day(32), done: 0 },
    { taskid: 'kitchen', subject: 'Fit the kitchen', parentid: parent('inside'), stackrank: '0|200000:', statecode: 0, owner: 'Nina Kowal', start: day(35), due: day(42), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Builder', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,Yo=`import React from 'react'
import { createMemoryTemplatesModule, createRowSelectionModule, createTaskEditingModule, DatasetControl, IMemoryTemplate, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'
import { TEMPLATES } from './templates'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })
const templates = new MemoryTable<IMemoryTemplate>({ idKey: 'id', rows: TEMPLATES })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

//the template's tasks are created in the table the task store reads
const taskModules = [createMemoryTemplatesModule({ tasks, templates })]
const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'single' })]

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} enableCreation enableEditing enableDeletion height='520px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <TaskGrid.DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,$o=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'uxtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'uxtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'research', subject: 'Research the checkout', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Maya Cohen', start: day(0), due: day(9), done: 60 },
    { taskid: 'analytics', subject: 'Read the analytics', parentid: parent('research'), stackrank: '0|100000:', statecode: 0, owner: 'Maya Cohen', start: day(0), due: day(3), done: 100 },
    { taskid: 'interviews', subject: 'Interview five shoppers', parentid: parent('research'), stackrank: '0|200000:', statecode: 0, owner: 'Arjun Rao', start: day(4), due: day(9), done: 40 },
    { taskid: 'redesign', subject: 'Redesign the checkout', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Arjun Rao', start: day(10), due: day(21), done: 0 },
    { taskid: 'wireframes', subject: 'Draw the wireframes', parentid: parent('redesign'), stackrank: '0|100000:', statecode: 0, owner: 'Arjun Rao', start: day(10), due: day(14), done: 0 },
    { taskid: 'prototype', subject: 'Build a prototype', parentid: parent('redesign'), stackrank: '0|200000:', statecode: 0, owner: 'Maya Cohen', start: day(15), due: day(21), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,qo=`import type { IMemoryTemplate } from '@talxis/base-controls'

export const TEMPLATES: IMemoryTemplate[] = [
    {
        id: 'usability',
        name: 'Run a usability test',
        data: { owner: 'Maya Cohen', done: 0 },
        children: [
            { data: { subject: 'Recruit five shoppers', owner: 'Maya Cohen', done: 0 } },
            { data: { subject: 'Run the sessions', owner: 'Arjun Rao', done: 0 } },
            { data: { subject: 'Write up what we learned', owner: 'Maya Cohen', done: 0 } },
        ],
    },
    {
        id: 'abtest',
        name: 'Run an A/B test',
        data: { owner: 'Arjun Rao', done: 0 },
        children: [
            { data: { subject: 'Pick the metric', owner: 'Maya Cohen', done: 0 } },
            { data: { subject: 'Build the variant', owner: 'Arjun Rao', done: 0 } },
            { data: { subject: 'Read the results', owner: 'Maya Cohen', done: 0 } },
        ],
    },
]
`,Qo=`import React from 'react'
import { DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, ITaskDataProvider, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, PATH_COLUMN_NAME, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const views: IDatasetControlView[] = [
    { id: 'due', name: 'By due date' },
    { id: 'plan', name: 'Whole plan' },
]

const getView = async (viewId: string, provider: ITaskDataProvider): Promise<IDatasetControlViewDefinition<ITaskViewData>> => {
    if (viewId === 'due') {
        provider.setSorting([{ name: 'due', sortDirection: 0 }])
        return {
            columns: [{ name: 'subject', visualSizeFactor: 220 }, { name: 'due', visualSizeFactor: 120 }, { name: 'owner', visualSizeFactor: 120 }, { name: PATH_COLUMN_NAME, visualSizeFactor: 200 }],
            data: { isFlatList: true },
        }
    }
    return { columns: [{ name: 'subject', visualSizeFactor: 260 }, { name: 'owner', visualSizeFactor: 130 }, { name: 'start', visualSizeFactor: 120 }, { name: 'due', visualSizeFactor: 120 }, { name: 'done', visualSizeFactor: 130 }] }
}

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
    getViews: async () => views,
    getView,
})

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} height='540px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <DatasetControl.QuickFind />
            <TaskGrid.DatasetControl.Settings enableHideInactiveTasks={false} />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGrid.Root defaultExpandedLevel={0} />
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,Xo=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'booktask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', PrimaryNameAttribute: 'subject', LogicalName: 'booktask', QuickFindColumns: ['subject'] }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'write', subject: 'Finish the manuscript', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Ruth Adler', start: day(0), due: day(11), done: 80 },
    { taskid: 'draft', subject: 'Write the last chapter', parentid: parent('write'), stackrank: '0|100000:', statecode: 0, owner: 'Ruth Adler', start: day(0), due: day(6), done: 100 },
    { taskid: 'edit', subject: 'Edit the manuscript', parentid: parent('write'), stackrank: '0|200000:', statecode: 0, owner: 'Owen Price', start: day(4), due: day(11), done: 50 },
    { taskid: 'make', subject: 'Make the book', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Owen Price', start: day(12), due: day(25), done: 0 },
    { taskid: 'cover', subject: 'Design the cover', parentid: parent('make'), stackrank: '0|100000:', statecode: 0, owner: 'Zoe Lam', start: day(12), due: day(16), done: 0 },
    { taskid: 'proof', subject: 'Read the proofs', parentid: parent('make'), stackrank: '0|200000:', statecode: 0, owner: 'Ruth Adler', start: day(17), due: day(22), done: 0 },
    { taskid: 'printing', subject: 'Print 5,000 copies', parentid: parent('make'), stackrank: '0|300000:', statecode: 0, owner: 'Owen Price', start: day(23), due: day(25), done: 0 },
    { taskid: 'publish', subject: 'Publish', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Zoe Lam', start: day(19), due: day(32), done: 0 },
    { taskid: 'bookshops', subject: 'Pitch to bookshops', parentid: parent('publish'), stackrank: '0|100000:', statecode: 0, owner: 'Zoe Lam', start: day(19), due: day(24), done: 0 },
    { taskid: 'party', subject: 'Hold the launch party', parentid: parent('publish'), stackrank: '0|200000:', statecode: 0, owner: 'Ruth Adler', start: null, due: day(32), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,Jo=`import React from 'react'
import { MessageBar, Stack } from '@fluentui/react'
import { createTaskDraggingModule, createTaskEditingModule, DatasetControl, IDatasetControl, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const taskModules = [createTaskDraggingModule()]
const gridModules = [createTaskEditingModule()]

const GridExample = () => {
    const [lastMove, setLastMove] = React.useState('Nothing yet')

    const onSetup = (control: IDatasetControl<ITaskViewData>) => {
        control.modules.observe('taskRuntime', taskRuntime => taskRuntime.services.observe('provider', provider =>
            provider.taskEvents.addEventListener('onTaskMoved', ({ movingRecord, targetRecord, position }) => {
                const where = position === 'child' ? 'into' : position
                setLastMove(\`\${movingRecord.getValue('subject')} \${where} \${targetRecord.getValue('subject')}\`)
            })))
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <TaskGrid.DatasetControl onLoad={loadTasks} onSetup={onSetup} modules={taskModules} enableEditing height='480px'>
            <DatasetControl.Body>
                <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
            </DatasetControl.Body>
        </TaskGrid.DatasetControl>
        <MessageBar>Last move: {lastMove}</MessageBar>
    </Stack>
}
`,Zo=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'offsitetask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'offsitetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'venue', subject: 'Find a venue', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Sara Kim', start: day(0), due: day(4), done: 100 },
    { taskid: 'shortlist', subject: 'Shortlist three venues', parentid: parent('venue'), stackrank: '0|100000:', statecode: 0, owner: 'Sara Kim', start: day(0), due: day(2), done: 100 },
    { taskid: 'visit', subject: 'Visit the venues', parentid: parent('venue'), stackrank: '0|200000:', statecode: 0, owner: 'Leo Martin', start: day(3), due: day(4), done: 100 },
    { taskid: 'agenda', subject: 'Plan the agenda', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Leo Martin', start: day(7), due: day(11), done: 40 },
    { taskid: 'speakers', subject: 'Invite the speakers', parentid: parent('agenda'), stackrank: '0|100000:', statecode: 0, owner: 'Leo Martin', start: day(7), due: day(9), done: 60 },
    { taskid: 'workshop', subject: 'Prepare the workshop', parentid: parent('agenda'), stackrank: '0|200000:', statecode: 0, owner: 'Sara Kim', start: day(9), due: day(11), done: 20 },
    { taskid: 'travel', subject: 'Arrange travel', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Sara Kim', start: day(14), due: day(18), done: 0 },
    { taskid: 'dinner', subject: 'Reserve the dinner', parentid: parent('travel'), stackrank: '0|100000:', statecode: 0, owner: 'Leo Martin', start: day(17), due: day(18), done: 0 },
    { taskid: 'rooms', subject: 'Book the rooms', parentid: parent('travel'), stackrank: '0|200000:', statecode: 0, owner: 'Sara Kim', start: day(15), due: day(16), done: 0 },
    { taskid: 'coach', subject: 'Book the coach', parentid: parent('travel'), stackrank: '0|300000:', statecode: 0, owner: 'Sara Kim', start: day(14), due: day(15), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Organiser', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,er=`import React from 'react'
import { MessageBar, Stack } from '@fluentui/react'
import { createRowSelectionModule, createTaskEditingModule, DatasetControl, IDatasetControl, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, TaskGrid, usePcfContext } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' })]

const GridExample = () => {
    const { formatting } = usePcfContext()
    const [lastChange, setLastChange] = React.useState('Nothing yet')

    const onSetup = (control: IDatasetControl<ITaskViewData>) => {
        control.modules.observe('taskRuntime', taskRuntime => taskRuntime.services.observe('provider', provider => {
            const removers = [
                provider.taskEvents.addEventListener('onTasksCreated', records => setLastChange(\`Tasks added: \${formatting.formatInteger(records.length)}\`)),
                provider.taskEvents.addEventListener('onTasksDeleted', taskIds => setLastChange(\`Tasks deleted: \${formatting.formatInteger(taskIds.length)}\`)),
                provider.addEventListener('onAfterRecordSaved', result => {
                    const subject = provider.getRecordsMap()[result.recordId]?.getValue('subject')
                    const columns = result.fields.map(name => provider.getColumnsMap()[name]?.displayName ?? name)
                    setLastChange(\`Saved \${subject}: \${columns.join(', ')}\`)
                }),
            ]
            return () => removers.forEach(remove => remove())
        }))
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <TaskGrid.DatasetControl onLoad={loadTasks} onSetup={onSetup} enableCreation enableEditing enableDeletion height='520px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <TaskGrid.DatasetControl.Ribbon />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
            </DatasetControl.Body>
        </TaskGrid.DatasetControl>
        <MessageBar>Last change: {lastChange}</MessageBar>
    </Stack>
}
`,tr=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'shoottask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'shoottask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'plan', subject: 'Plan the shoot', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Mia Rossi', start: day(0), due: day(4), done: 70 },
    { taskid: 'brief', subject: 'Write the brief', parentid: parent('plan'), stackrank: '0|100000:', statecode: 0, owner: 'Mia Rossi', start: day(0), due: day(1), done: 100 },
    { taskid: 'studio', subject: 'Book the studio', parentid: parent('plan'), stackrank: '0|200000:', statecode: 0, owner: 'Jonas Weber', start: day(2), due: day(4), done: 50 },
    { taskid: 'cast', subject: 'Cast the models', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Ana Lima', start: day(7), due: day(11), done: 30 },
    { taskid: 'agencies', subject: 'Call the agencies', parentid: parent('cast'), stackrank: '0|100000:', statecode: 0, owner: 'Ana Lima', start: day(7), due: day(8), done: 60 },
    { taskid: 'fittings', subject: 'Run the fittings', parentid: parent('cast'), stackrank: '0|200000:', statecode: 0, owner: 'Ana Lima', start: day(9), due: day(11), done: 0 },
    { taskid: 'shoot', subject: 'Shoot and edit', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Jonas Weber', start: day(14), due: day(25), done: 0 },
    { taskid: 'photos', subject: 'Shoot the spring range', parentid: parent('shoot'), stackrank: '0|100000:', statecode: 0, owner: 'Jonas Weber', start: day(14), due: day(16), done: 0 },
    { taskid: 'retouch', subject: 'Retouch the photos', parentid: parent('shoot'), stackrank: '0|200000:', statecode: 0, owner: 'Mia Rossi', start: day(17), due: day(23), done: 0 },
    { taskid: 'print', subject: 'Send to print', parentid: parent('shoot'), stackrank: '0|300000:', statecode: 0, owner: 'Mia Rossi', start: null, due: day(25), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Photographer', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,ar=`import React from 'react'
import { MessageBar, Stack } from '@fluentui/react'
import { createTaskEditingModule, DatasetControl, IDatasetControl, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, TaskGrid, createBarDraggingModule, createLibraryModule, createTaskTooltipModule, TaskGantt } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const gridModules = [createTaskEditingModule()]
const ganttModules = [createLibraryModule(), createBarDraggingModule(), createTaskTooltipModule()]

const GridExample = () => {
    const [lastChange, setLastChange] = React.useState('nothing yet')

    const onSetup = (control: IDatasetControl<ITaskViewData>) => {
        control.modules.observe('taskRuntime', taskRuntime => taskRuntime.services.observe('provider', provider =>
            provider.addEventListener('onAfterRecordSaved', result => {
                const record = provider.getRecordsMap()[result.recordId]
                setLastChange(\`\${record?.getValue('subject')}, \${record?.getFormattedValue('start')} to \${record?.getFormattedValue('due')}, \${record?.getFormattedValue('done')}% done\`)
            })))
    }

    return <Stack tokens={{ childrenGap: 8 }}>
        <TaskGrid.DatasetControl onLoad={loadTasks} onSetup={onSetup} enableEditing height='520px'>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <TaskGantt.ZoomSlider />
                </DatasetControl.Header.Start>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <TaskGantt.Split defaultGanttSize={70}>
                    <TaskGrid.Root defaultExpandedLevel={0} modules={gridModules} />
                    <TaskGantt.Root modules={ganttModules} />
                </TaskGantt.Split>
            </DatasetControl.Body>
        </TaskGrid.DatasetControl>
        <MessageBar>Last saved: {lastChange}</MessageBar>
    </Stack>
}
`,nr=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'storetask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'storetask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'ready', subject: 'Get the shop ready', parentid: null, stackrank: '0|100000:', statecode: 0, start: day(0), due: day(11), done: 60 },
    { taskid: 'keys', subject: 'Collect the keys', parentid: parent('ready'), stackrank: '0|100000:', statecode: 0, start: day(0), due: day(0), done: 100 },
    { taskid: 'fitout', subject: 'Fit out the shop', parentid: parent('ready'), stackrank: '0|200000:', statecode: 0, start: day(1), due: day(8), done: 70 },
    { taskid: 'signage', subject: 'Put up the signage', parentid: parent('ready'), stackrank: '0|300000:', statecode: 0, start: day(9), due: day(11), done: 0 },
    { taskid: 'stock', subject: 'Stock the shelves', parentid: null, stackrank: '0|200000:', statecode: 0, start: day(12), due: day(18), done: 0 },
    { taskid: 'order', subject: 'Order the first stock', parentid: parent('stock'), stackrank: '0|100000:', statecode: 0, start: day(12), due: day(14), done: 0 },
    { taskid: 'shelves', subject: 'Fill the shelves', parentid: parent('stock'), stackrank: '0|200000:', statecode: 0, start: day(15), due: day(18), done: 0 },
    { taskid: 'open', subject: 'Open the doors', parentid: null, stackrank: '0|300000:', statecode: 0, start: day(19), due: day(25), done: 0 },
    { taskid: 'staff', subject: 'Train the staff', parentid: parent('open'), stackrank: '0|100000:', statecode: 0, start: day(19), due: day(23), done: 0 },
    { taskid: 'opening', subject: 'Opening day', parentid: parent('open'), stackrank: '0|200000:', statecode: 0, start: null, due: day(25), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 230 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 110, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,or=`import React from 'react'
import { DatasetControl, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid } from '@talxis/base-controls'
import type { IRawRecord } from '@talxis/base-controls/data'
import { TASK_COLUMNS, TASK_METADATA, TASK_ROWS } from './tasks'

const tasks = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: TASK_ROWS })

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
    fieldMapping: { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' },
})

const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} height='480px'>
    <DatasetControl.Body>
        <TaskGrid.Root defaultExpandedLevel={0} />
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,rr=`import dayjs from 'dayjs'
import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

//the plan started last Monday
const day = (offset: number) => dayjs().startOf('week').add(1, 'day').subtract(1, 'week').add(offset, 'day').format('YYYY-MM-DD')
const parent = (taskid: string) => [{ id: { guid: taskid }, etn: 'webtask', name: '' }]

export const TASK_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'webtask' }

export const TASK_ROWS: IRawRecord[] = [
    { taskid: 'plan', subject: 'Plan the site', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Eva Novak', start: day(0), due: day(4), done: 80 },
    { taskid: 'goals', subject: 'Agree the goals', parentid: parent('plan'), stackrank: '0|100000:', statecode: 0, owner: 'Eva Novak', start: day(0), due: day(1), done: 100 },
    { taskid: 'sitemap', subject: 'Write the sitemap', parentid: parent('plan'), stackrank: '0|200000:', statecode: 0, owner: 'Tom Hughes', start: day(2), due: day(4), done: 60 },
    { taskid: 'design', subject: 'Design the pages', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Priya Shah', start: day(7), due: day(18), done: 20 },
    { taskid: 'home', subject: 'Design the home page', parentid: parent('design'), stackrank: '0|100000:', statecode: 0, owner: 'Priya Shah', start: day(7), due: day(11), done: 40 },
    { taskid: 'products', subject: 'Design the product pages', parentid: parent('design'), stackrank: '0|200000:', statecode: 0, owner: 'Priya Shah', start: day(14), due: day(18), done: 0 },
    { taskid: 'build', subject: 'Build and launch', parentid: null, stackrank: '0|300000:', statecode: 0, owner: 'Tom Hughes', start: day(21), due: day(32), done: 0 },
    { taskid: 'pages', subject: 'Build the pages', parentid: parent('build'), stackrank: '0|100000:', statecode: 0, owner: 'Tom Hughes', start: day(21), due: day(29), done: 0 },
    { taskid: 'content', subject: 'Move the content', parentid: parent('build'), stackrank: '0|200000:', statecode: 0, owner: 'Eva Novak', start: day(24), due: day(30), done: 0 },
    { taskid: 'launch', subject: 'Go live', parentid: parent('build'), stackrank: '0|300000:', statecode: 0, owner: 'Tom Hughes', start: null, due: day(32), done: 0 },
]

export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 260 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 130 },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 130, metadata: { MinValue: 0, MaxValue: 100 } },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]
`,sr=`import React from 'react'
import { Card, RuntimeHost, usePcfContext, useRerender, useRuntime } from '@talxis/base-controls'
import { PrimaryButton, Separator, Stack, Text } from '@fluentui/react'
import { InvoiceRuntime } from './InvoiceRuntime'

const Invoice = () => {
    const runtime = useRuntime<InvoiceRuntime>()
    const { formatting } = usePcfContext()
    const { rerender } = useRerender()
    const invoice = runtime.getInvoice()
    const total = invoice.lines.reduce((sum, line) => sum + line.amount, 0)

    const approve = async () => {
        await runtime.approve()
        rerender()
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <RuntimeHost.NotificationBar />
        <Text variant='mediumPlus'>{invoice.supplier}</Text>
        {invoice.lines.map(line => <Stack key={line.text} horizontal horizontalAlign='space-between'>
            <Text>{line.text}</Text>
            <Text>{formatting.formatCurrency(line.amount, 0)}</Text>
        </Stack>)}
        <Separator />
        <Stack horizontal horizontalAlign='space-between' verticalAlign='center'>
            <Text variant='xLarge' style={{ fontWeight: 600 }}>{formatting.formatCurrency(total, 0)}</Text>
            <PrimaryButton text={runtime.isApproved() ? 'Approved' : 'Approve'} iconProps={{ iconName: runtime.isApproved() ? 'CheckMark' : 'Money' }} disabled={runtime.isApproved()} onClick={approve} />
        </Stack>
    </Stack>
}

const GridExample = () => {
    const { formatting } = usePcfContext()

    const onReady = (runtime: InvoiceRuntime) => {
        const due = formatting.formatDateLongAbbreviated(runtime.getInvoice().due)
        runtime.notifications.add({ id: 'due', text: \`Due \${due}: approve it to pay on time.\`, level: 'WARNING' })
    }

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Invoice INV-2093</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            <div style={{ minHeight: 220 }}>
                <RuntimeHost.Root createRuntime={() => new InvoiceRuntime()} onReady={onReady}>
                    <Invoice />
                </RuntimeHost.Root>
            </div>
        </Card.Body>
    </Card.Root>
}
`,ir=`import { Runtime } from '@talxis/base-controls'
import { financeService, IInvoice } from './invoice'

export class InvoiceRuntime extends Runtime {
    private _invoice?: IInvoice
    private _isApproved = false

    public getInvoice(): IInvoice {
        return this._invoice!
    }

    public isApproved(): boolean {
        return this._isApproved
    }

    public async approve(): Promise<void> {
        const confirmation = await this.execute(() => financeService.approve(this.getInvoice().number), {
            loading: { message: 'Approving…' },
            error: { title: 'The invoice was not approved.', rethrow: false },
        })
        if (confirmation) {
            this._isApproved = true
            this.notifications.remove('due')
            this.notifications.add({ id: 'approved', text: confirmation, level: 'SUCCESS' })
        }
    }

    protected async onInit(): Promise<void> {
        this._invoice = await financeService.fetchInvoice()
    }

    protected onDestroy(): void { }
}
`,lr=`import dayjs from 'dayjs'

export interface IInvoice {
    number: string
    due: Date
    supplier: string
    lines: { text: string; amount: number }[]
}

const wait = (milliseconds: number) => new Promise(resolve => setTimeout(resolve, milliseconds))

//stands in for the finance system
export const financeService = {
    fetchInvoice: async (): Promise<IInvoice> => {
        await wait(600)
        return {
            number: 'INV-2093',
            due: dayjs().startOf('day').add(3, 'day').toDate(),
            supplier: 'Nordlicht Studio',
            lines: [
                { text: 'Brand workshop, two days', amount: 3200 },
                { text: 'Logo and type system', amount: 4800 },
                { text: 'Launch posters, print-ready', amount: 1150 },
            ],
        }
    },
    approve: async (invoiceNumber: string): Promise<string> => {
        await wait(1800)
        return \`\${invoiceNumber} is approved and queued for payment.\`
    },
}
`,dr=`import React from 'react'
import { Card, RuntimeHost, usePcfContext, useRuntime } from '@talxis/base-controls'
import { ActivityItem, Icon, Stack, Toggle } from '@fluentui/react'
import { trackingService } from './tracking'
import { ParcelRuntime } from './ParcelRuntime'

const Timeline = () => {
    const runtime = useRuntime<ParcelRuntime>()
    const { formatting } = usePcfContext()
    return <Stack tokens={{ childrenGap: 16 }}>
        {runtime.getEvents().map(event => <ActivityItem
            key={event.text}
            activityIcon={<Icon iconName={event.isDone ? 'CompletedSolid' : 'CircleRing'} />}
            activityDescription={\`\${event.text}, \${event.place}\`}
            timeStamp={event.isDone ? formatting.formatDateShort(event.time, true) : \`Expected by \${formatting.formatDateShort(event.time, true)}\`} />)}
    </Stack>
}

const GridExample = () => {
    const [isOnline, setIsOnline] = React.useState(trackingService.isOnline)

    const onChange = (checked: boolean) => {
        trackingService.isOnline = checked
        setIsOnline(checked)
    }

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Parcel PX-48213</Card.Title>
            </Card.Header.Start>
            <Card.Header.End>
                <Toggle label='Service online' inlineLabel checked={isOnline} onChange={(_, checked) => onChange(!!checked)} styles={{ root: { margin: 0 } }} />
            </Card.Header.End>
        </Card.Header>
        <Card.Body>
            <div style={{ height: 250 }}>
                <RuntimeHost.Root createRuntime={() => new ParcelRuntime('PX-48213')}>
                    <Timeline />
                </RuntimeHost.Root>
            </div>
        </Card.Body>
    </Card.Root>
}
`,cr=`import { Runtime } from '@talxis/base-controls'
import { IParcelEvent, trackingService } from './tracking'

export class ParcelRuntime extends Runtime {
    private _parcelId: string
    private _events: IParcelEvent[] = []

    constructor(parcelId: string) {
        super()
        this._parcelId = parcelId
    }

    public getEvents(): IParcelEvent[] {
        return this._events
    }

    //a throw here shows the error with Try again
    protected async onInit(): Promise<void> {
        this._events = await trackingService.fetchParcel(this._parcelId)
    }

    protected onDestroy(): void { }
}
`,mr=`import dayjs from 'dayjs'

export interface IParcelEvent {
    text: string
    place: string
    time: Date
    isDone: boolean
}

const at = (daysAgo: number, hour: number, minute: number) => dayjs().startOf('day').subtract(daysAgo, 'day').hour(hour).minute(minute).toDate()

//stands in for a tracking service that is down
export const trackingService = {
    isOnline: false,
    fetchParcel: async (parcelId: string): Promise<IParcelEvent[]> => {
        await new Promise(resolve => setTimeout(resolve, 1200))
        if (!trackingService.isOnline) {
            throw new Error(\`The tracking service did not answer for \${parcelId}.\`)
        }
        return [
            { text: 'Picked up', place: 'Leipzig hub', time: at(1, 8, 12), isDone: true },
            { text: 'Cleared customs', place: 'Dresden', time: at(1, 16, 40), isDone: true },
            { text: 'Out for delivery', place: 'Prague 7', time: at(0, 7, 5), isDone: true },
            { text: 'Delivered', place: 'Front desk', time: at(0, 14, 0), isDone: false },
        ]
    },
}
`,ur=`import { Runtime } from '@talxis/base-controls'
import { fetchForecast, IForecastDay } from './forecast'

/** One for each time the control mounts: it loads the forecast before anything is drawn. */
export class ForecastRuntime extends Runtime {
    private _storeKey: string
    private _days: IForecastDay[] = []

    constructor(storeKey: string) {
        super()
        this._storeKey = storeKey
    }

    public getDays(): IForecastDay[] {
        return this._days
    }

    public getBusiestDay(): IForecastDay {
        return this._days.reduce((busiest, day) => day.visitors > busiest.visitors ? day : busiest)
    }

    protected async onInit(): Promise<void> {
        this._days = await fetchForecast(this._storeKey)
    }

    protected onDestroy(): void { }
}
`,pr=`import React from 'react'
import { Card, RuntimeHost, usePcfContext, useRuntime } from '@talxis/base-controls'
import { IconButton, Pivot, PivotItem, ProgressIndicator, Stack, Text } from '@fluentui/react'
import { STORES } from './forecast'
import { ForecastRuntime } from './ForecastRuntime'

//drawn only once the runtime has loaded
const Forecast = () => {
    const runtime = useRuntime<ForecastRuntime>()
    const { formatting } = usePcfContext()
    const busiest = runtime.getBusiestDay()
    const getDayName = (date: Date) => formatting.dateFormattingInfo.abbreviatedDayNames[date.getDay()]

    return <Stack tokens={{ childrenGap: 8 }}>
        <Stack horizontal horizontalAlign='space-between' verticalAlign='center'>
            <Text variant='xLarge'>{formatting.formatInteger(busiest.visitors)} visitors on {getDayName(busiest.date)}</Text>
            <IconButton iconProps={{ iconName: 'Refresh' }} title='Load again' ariaLabel='Load again' onClick={() => runtime.lifecycle.remount()} />
        </Stack>
        {runtime.getDays().map(day => <ProgressIndicator
            key={day.date.toISOString()}
            label={\`\${getDayName(day.date)}: \${formatting.formatInteger(day.visitors)}\`}
            percentComplete={day.visitors / busiest.visitors} />)}
    </Stack>
}

const GridExample = () => {
    const [storeKey, setStoreKey] = React.useState(STORES[0].key)

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Footfall forecast</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            <Pivot selectedKey={storeKey} headersOnly onLinkClick={item => setStoreKey(item!.props.itemKey!)}>
                {STORES.map(store => <PivotItem key={store.key} itemKey={store.key} headerText={store.name} itemIcon='Shop' />)}
            </Pivot>
            <div style={{ height: 380, marginTop: 16 }}>
                {/* createRuntime is read once per mount */}
                <RuntimeHost.Root key={storeKey} createRuntime={() => new ForecastRuntime(storeKey)}>
                    <Forecast />
                </RuntimeHost.Root>
            </div>
        </Card.Body>
    </Card.Root>
}
`,yr=`import dayjs from 'dayjs'

export interface IForecastDay {
    date: Date
    visitors: number
}

export const STORES = [
    { key: 'krakow', name: 'Kraków', seats: 54 },
    { key: 'ghent', name: 'Ghent', seats: 30 },
    { key: 'bologna', name: 'Bologna', seats: 42 },
]

const WEEK_SHAPE = [0.55, 0.6, 0.7, 0.75, 1.1, 1.45, 1.2]

//stands in for a forecast service that takes a moment to answer
export const fetchForecast = async (storeKey: string): Promise<IForecastDay[]> => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    const store = STORES.find(candidate => candidate.key === storeKey)!
    const monday = dayjs().startOf('week').add(8, 'day')
    return WEEK_SHAPE.map((shape, index) => ({ date: monday.add(index, 'day').toDate(), visitors: Math.round(store.seats * 9 * shape) }))
}
`,gr=`import React from 'react'
import dayjs from 'dayjs'
import { Card, ErrorHelper, ErrorMessageBar, IRuntimeHostComponents, LoadingBoundary, NotificationMessageBar, RuntimeHost, usePcfContext, useRerender, useRuntime } from '@talxis/base-controls'
import { DefaultButton, PrimaryButton, Stack, Toggle } from '@fluentui/react'
import { calendarService, ISlot } from './calendar'
import { RoomRuntime } from './RoomRuntime'

const COMPONENTS: Partial<IRuntimeHostComponents> = {
    placeholder: {
        onRenderText: props => <LoadingBoundary.Text {...props} text='Asking the room calendar…' />,
    },
    mountError: {
        onRender: props => <ErrorMessageBar.Root title={props.title} onRetry={props.onRetry} />,
    },
    //in the card, in place of the error dialog
    executeError: {
        onRender: props => props.failures.length === 0 ? null : <div style={{ marginTop: 12 }}>
            <NotificationMessageBar.Root messages={props.failures.map(failure => ({
                level: 'ERROR',
                text: \`\${failure.title} \${ErrorHelper.getMessageFromError(failure.error)}\`,
                onDismiss: () => props.onDismiss(failure),
            }))} />
        </div>,
    },
}

const Slots = () => {
    const runtime = useRuntime<RoomRuntime>()
    const { formatting } = usePcfContext()
    const { rerender } = useRerender()

    const book = async (slot: ISlot) => {
        await runtime.book(slot)
        rerender()
    }

    return <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
        {runtime.getSlots().map(slot => {
            const time = dayjs(slot.start).format(formatting.dateFormattingInfo.shortTimePattern)
            return slot === runtime.getBooked()
                ? <PrimaryButton key={time} text={time} iconProps={{ iconName: 'CheckMark' }} />
                : <DefaultButton key={time} text={time} iconProps={{ iconName: 'Clock' }} disabled={!slot.isFree} onClick={() => book(slot)} />
        })}
    </Stack>
}

const GridExample = () => {
    const [isOnline, setIsOnline] = React.useState(calendarService.isOnline)

    const onChange = (checked: boolean) => {
        calendarService.isOnline = checked
        setIsOnline(checked)
    }

    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Card.Title>Room Vltava, today</Card.Title>
            </Card.Header.Start>
            <Card.Header.End>
                <Toggle label='Calendar online' inlineLabel checked={isOnline} onChange={(_, checked) => onChange(!!checked)} styles={{ root: { margin: 0 } }} />
            </Card.Header.End>
        </Card.Header>
        <Card.Body>
            <div style={{ minHeight: 90 }}>
                <RuntimeHost.Root createRuntime={() => new RoomRuntime()} components={COMPONENTS}>
                    <Slots />
                </RuntimeHost.Root>
            </div>
        </Card.Body>
    </Card.Root>
}
`,hr=`import { Runtime } from '@talxis/base-controls'
import { calendarService, ISlot } from './calendar'

export class RoomRuntime extends Runtime {
    private _slots: ISlot[] = []
    private _booked?: ISlot

    public getSlots(): ISlot[] {
        return this._slots
    }

    public getBooked(): ISlot | undefined {
        return this._booked
    }

    public async book(slot: ISlot): Promise<void> {
        await this.execute(async () => {
            await calendarService.book(slot.start)
            this._booked = slot
        }, { loading: { message: 'Booking the room…' }, error: { title: 'The room was not booked.', rethrow: false } })
    }

    protected async onInit(): Promise<void> {
        this._slots = await calendarService.fetchSlots()
    }

    protected onDestroy(): void { }
}
`,kr=`import dayjs from 'dayjs'

export interface ISlot {
    start: Date
    isFree: boolean
}

const wait = (milliseconds: number) => new Promise(resolve => setTimeout(resolve, milliseconds))

const today = (hour: number) => dayjs().startOf('day').hour(hour).toDate()

//stands in for a room calendar that is down, and that loses a race for the 14:00 slot
export const calendarService = {
    isOnline: false,
    fetchSlots: async (): Promise<ISlot[]> => {
        await wait(1500)
        if (!calendarService.isOnline) {
            throw new Error('The room calendar did not answer.')
        }
        return [9, 11, 14, 16].map(hour => ({ start: today(hour), isFree: hour !== 9 }))
    },
    book: async (start: Date): Promise<void> => {
        await wait(1200)
        if (start.getHours() === 14) {
            throw new Error('Someone else booked it a moment ago.')
        }
    },
}
`,br=`import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { getStock, isLow, loadProducts } from './products'

const onSetup = (grid: IGrid) => {
    grid.cells.hooks.theme.add((builder, { record, columnName, row }) => {
        if (row !== 'record') {
            return
        }
        if (getStock(record) === 0) {
            builder.tint('#d13438', columnName === 'stock' ? 'solid' : 'subtle')
        }
        else if (columnName === 'stock' && isLow(record)) {
            builder.tint('#ca5010', 'strong')
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={loadProducts} height='300px'>
    <DatasetControl.Body>
        <Grid.ClientSide onSetup={onSetup} enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Sr=`import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/base-controls/data'

const CATEGORIES = [
    { Value: 1, Label: 'Seating', Color: '#0078d4' },
    { Value: 2, Label: 'Desks', Color: '#8764b8' },
    { Value: 3, Label: 'Lighting', Color: '#c19c00' },
]

const COLUMNS: IColumn[] = [
    { name: 'product', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 190 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, metadata: { OptionSet: CATEGORIES }, visualSizeFactor: 110 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'reorder', displayName: 'Reorder at', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'price', displayName: 'Price', dataType: DataTypes.Currency, visualSizeFactor: 110 },
]

const PRODUCTS = [
    { id: 'p1', product: 'Aalto lounge chair', category: 1, stock: 42, reorder: 10, price: 389 },
    { id: 'p2', product: 'Birch standing desk', category: 2, stock: 0, reorder: 5, price: 749 },
    { id: 'p3', product: 'Copper pendant lamp', category: 3, stock: 6, reorder: 12, price: 129 },
    { id: 'p4', product: 'Danish dining chair', category: 1, stock: 18, reorder: 8, price: 159 },
    { id: 'p5', product: 'Elm writing desk', category: 2, stock: 3, reorder: 4, price: 520 },
    { id: 'p6', product: 'Fjord floor lamp', category: 3, stock: 27, reorder: 6, price: 210 },
]

export const getStock = (product: IRecord) => Number(product.getValue('stock'))

export const isLow = (product: IRecord) => getStock(product) < Number(product.getValue('reorder'))

export const loadProducts = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: PRODUCTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'product', LogicalName: 'product' },
    }),
})
`,fr=`import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { isDelivered, loadShipments } from './shipments'

const onSetup = (grid: IGrid) => {
    //the editing module loads after onSetup
    grid.modules.observe('editing', editing => {
        editing.locks.hooks.row.add((result, { record }) => {
            if (isDelivered(record)) {
                result.isLocked = true
            }
        })
        editing.locks.hooks.cell.add((result, { record, columnName }) => {
            if (columnName === 'notes' && isDelivered(record)) {
                result.isLocked = false
            }
        })
    })
}

const GridExample = () => <DatasetControl.Root onLoad={loadShipments} height='260px'>
    <DatasetControl.Body>
        <Grid.ClientSide onSetup={onSetup} enableOptionSetColors modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,vr=`import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/base-controls/data'

const DELIVERED = 3

const STATUSES = [
    { Value: 1, Label: 'Booked', Color: '#605e5c' },
    { Value: 2, Label: 'In transit', Color: '#0078d4' },
    { Value: DELIVERED, Label: 'Delivered', Color: '#107c10' },
    { Value: 4, Label: 'Delayed', Color: '#d13438' },
]

const COLUMNS: IColumn[] = [
    { name: 'shipment', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'route', displayName: 'Route', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 120 },
    { name: 'weight', displayName: 'Weight (kg)', dataType: DataTypes.Decimal, metadata: { Precision: 0 }, visualSizeFactor: 110 },
    { name: 'eta', displayName: 'ETA', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'notes', displayName: 'Notes', dataType: DataTypes.SingleLineText, visualSizeFactor: 220 },
]

const inDays = (days: number) => dayjs().startOf('day').add(days, 'day').format('YYYY-MM-DD')

const SHIPMENTS = [
    { id: 's1', shipment: 'SH-2041', route: 'Rotterdam → Prague', status: 2, weight: 1840, eta: inDays(2), notes: '' },
    { id: 's2', shipment: 'SH-2042', route: 'Hamburg → Vienna', status: DELIVERED, weight: 920, eta: inDays(-3), notes: 'Signed by P. Weber' },
    { id: 's3', shipment: 'SH-2043', route: 'Gdańsk → Brno', status: 4, weight: 2310, eta: inDays(1), notes: 'Held at customs' },
    { id: 's4', shipment: 'SH-2044', route: 'Antwerp → Bratislava', status: DELIVERED, weight: 640, eta: inDays(-6), notes: '' },
    { id: 's5', shipment: 'SH-2045', route: 'Trieste → Budapest', status: 1, weight: 1275, eta: inDays(9), notes: '' },
]

export const isDelivered = (shipment: IRecord) => Number(shipment.getValue('status')) === DELIVERED

export const loadShipments = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: SHIPMENTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'shipment', LogicalName: 'shipment' },
    }),
})
`,Cr=`import React from 'react'
import { Grid, DatasetControl, IGrid, Panel } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'
import { Icon, Persona, PersonaSize, Stack, Text } from '@fluentui/react'
import { loadEmployees } from './employees'

const CONTACTS = [
    { columnName: 'email', iconName: 'Mail' },
    { columnName: 'phone', iconName: 'Phone' },
    { columnName: 'office', iconName: 'CityNext' },
]

const GridExample = () => {
    const [employee, setEmployee] = React.useState<IRecord>()

    const onSetup = (grid: IGrid) => {
        grid.hooks.openRecord.add(request => {
            //a handled request is not passed on to the provider
            request.isHandled = true
            setEmployee(request.record)
        })
    }

    return <>
        <DatasetControl.Root onLoad={loadEmployees} height='260px'>
            <DatasetControl.Body>
                <Grid.ClientSide onSetup={onSetup} enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
        <Panel isOpen={!!employee} headerText='Employee' isLightDismiss onDismiss={() => setEmployee(undefined)}>
            {employee && <Stack tokens={{ childrenGap: 24 }}>
                <Persona
                    size={PersonaSize.size72}
                    text={employee.getFormattedValue('fullname') ?? undefined}
                    secondaryText={employee.getFormattedValue('jobtitle') ?? undefined}
                    tertiaryText={employee.getFormattedValue('department') ?? undefined} />
                <Stack tokens={{ childrenGap: 12 }}>
                    {CONTACTS.map(contact => <Stack key={contact.columnName} horizontal verticalAlign='center' tokens={{ childrenGap: 12 }}>
                        <Icon iconName={contact.iconName} />
                        <Text>{employee.getFormattedValue(contact.columnName)}</Text>
                    </Stack>)}
                </Stack>
            </Stack>}
        </Panel>
    </>
}
`,Tr=`import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const DEPARTMENTS = [
    { Value: 1, Label: 'Engineering', Color: '#0078d4' },
    { Value: 2, Label: 'Design', Color: '#8764b8' },
    { Value: 3, Label: 'Sales', Color: '#107c10' },
    { Value: 4, Label: 'Finance', Color: '#c19c00' },
]

const COLUMNS: IColumn[] = [
    { name: 'fullname', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'jobtitle', displayName: 'Job title', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, metadata: { OptionSet: DEPARTMENTS }, visualSizeFactor: 130 },
    { name: 'office', displayName: 'Office', dataType: DataTypes.SingleLineText, visualSizeFactor: 110 },
    { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail, visualSizeFactor: 210 },
    { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLinePhone, isHidden: true },
]

const EMPLOYEES = [
    { id: 'e1', fullname: 'Eva Horáková', jobtitle: 'Engineering manager', department: 1, office: 'Prague', email: 'eva.horakova@contoso.com', phone: '+420 601 234 567' },
    { id: 'e2', fullname: 'Lukas Meier', jobtitle: 'Product designer', department: 2, office: 'Vienna', email: 'lukas.meier@contoso.com', phone: '+43 660 123 4567' },
    { id: 'e3', fullname: 'Zofia Wiśniewska', jobtitle: 'Account executive', department: 3, office: 'Kraków', email: 'zofia.wisniewska@contoso.com', phone: '+48 512 345 678' },
    { id: 'e4', fullname: 'Tomás Rivera', jobtitle: 'Financial analyst', department: 4, office: 'Madrid', email: 'tomas.rivera@contoso.com', phone: '+34 612 345 678' },
    { id: 'e5', fullname: 'Ingrid Dahl', jobtitle: 'Senior developer', department: 1, office: 'Oslo', email: 'ingrid.dahl@contoso.com', phone: '+47 412 34 567' },
]

export const loadEmployees = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: EMPLOYEES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'fullname', LogicalName: 'employee' },
    }),
})
`,xr=`import React from 'react'
import { Grid, DatasetControl, IGrid } from '@talxis/base-controls'
import { Stack, SwatchColorPicker, Toggle } from '@fluentui/react'
import { isOverTarget, loadStores } from './stores'

const COLOURS = [
    { id: 'green', label: 'Green', color: '#107c10' },
    { id: 'blue', label: 'Blue', color: '#0078d4' },
    { id: 'purple', label: 'Purple', color: '#8764b8' },
    { id: 'orange', label: 'Orange', color: '#ca5010' },
]

const highlight = (grid: IGrid, hue: string) => grid.cells.hooks.theme.add((builder, { record, columnName, row }) => {
    if (row === 'record' && isOverTarget(record)) {
        builder.tint(hue, columnName === 'sales' ? 'strong' : 'subtle')
    }
})

const GridExample = () => {
    const gridRef = React.useRef<IGrid>()
    const removeHighlightRef = React.useRef<() => void>()
    const [isOn, setIsOn] = React.useState(true)
    const [hue, setHue] = React.useState(COLOURS[0].color)

    const onSetup = (grid: IGrid) => {
        gridRef.current = grid
        removeHighlightRef.current = isOn ? highlight(grid, hue) : undefined
    }

    const apply = (on: boolean, color: string) => {
        const grid = gridRef.current!
        removeHighlightRef.current?.()
        removeHighlightRef.current = on ? highlight(grid, color) : undefined
        //cells are drawn again only when asked
        grid.cells.render()
        setIsOn(on)
        setHue(color)
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 16 }}>
            <Toggle label='Highlight stores over target' inlineLabel checked={isOn} onChange={(_, checked) => apply(!!checked, hue)} styles={{ root: { marginBottom: 0 } }} />
            <SwatchColorPicker
                columnCount={COLOURS.length}
                cellShape='circle'
                cellHeight={24}
                cellWidth={24}
                colorCells={COLOURS}
                selectedId={COLOURS.find(colour => colour.color === hue)?.id}
                onChange={(_, id, color) => color && apply(true, color)} />
        </Stack>
        <DatasetControl.Root onLoad={loadStores} height='260px'>
            <DatasetControl.Body>
                <Grid.ClientSide onSetup={onSetup} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Stack>
}
`,wr=`import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'store', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 190 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'sales', displayName: 'Sales this month', dataType: DataTypes.Currency, visualSizeFactor: 140 },
    { name: 'target', displayName: 'Target', dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

const STORES = [
    { id: 'st1', store: 'Brno Vaňkovka', manager: 'Petra Dvořák', sales: 128400, target: 110000 },
    { id: 'st2', store: 'Graz Annenstraße', manager: 'Felix Huber', sales: 86200, target: 95000 },
    { id: 'st3', store: 'Ljubljana Center', manager: 'Nina Kos', sales: 102700, target: 90000 },
    { id: 'st4', store: 'Poznań Stary Rynek', manager: 'Marek Zając', sales: 74300, target: 85000 },
    { id: 'st5', store: 'Salzburg Altstadt', manager: 'Lena Gruber', sales: 117900, target: 100000 },
]

export const isOverTarget = (store: IRecord) => Number(store.getValue('sales')) > Number(store.getValue('target'))

export const loadStores = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'store', LogicalName: 'store' },
    }),
})
`,Dr=`import React from 'react'
import { Grid, createRowSelectionModule, DatasetControl, DATASET_CONTROL_RIBBON_COMMAND_IDS, IDatasetControl } from '@talxis/base-controls'
import { loadTasks, markDone } from './tasks'

const onSetup = (control: IDatasetControl) => {
    control.ribbon.hooks.commands.add(commands => {
        const refresh = commands.find(command => command.id === DATASET_CONTROL_RIBBON_COMMAND_IDS.refresh)
        if (refresh) {
            refresh.icon = { ...refresh.icon, only: true }
        }
        const count = control.provider.getSelectedRecordIds().length
        if (count > 0) {
            commands.push({ id: 'done', label: \`Mark \${count} done\`, icon: { name: 'CheckMark' }, onExecute: () => markDone(control.provider) })
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={loadTasks} onSetup={onSetup} height='300px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,_r=`import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IDataProvider, MemoryDataProvider } from '@talxis/base-controls/data'

const DONE = 3

const STATUSES = [
    { Value: 1, Label: 'To do', Color: '#605e5c' },
    { Value: 2, Label: 'In progress', Color: '#0078d4' },
    { Value: DONE, Label: 'Done', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'task', displayName: 'Task', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 220 },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

const inDays = (days: number) => dayjs().startOf('day').add(days, 'day').format('YYYY-MM-DD')

const TASKS = [
    { id: 't1', task: 'Book the launch venue', owner: 'Mia Novak', status: DONE, due: inDays(-4) },
    { id: 't2', task: 'Write the press release', owner: 'Jonas Berg', status: 2, due: inDays(1) },
    { id: 't3', task: 'Print the brochures', owner: 'Mia Novak', status: 1, due: inDays(3) },
    { id: 't4', task: 'Send the invitations', owner: 'Aisha Khan', status: 1, due: inDays(5) },
    { id: 't5', task: 'Rehearse the keynote', owner: 'Jonas Berg', status: 1, due: inDays(8) },
]

export const markDone = async (provider: IDataProvider) => {
    provider.getSelectedRecordIds().forEach(id => provider.getRecordsMap()[id].setValue('status', DONE))
    await provider.save()
    provider.clearSelectedRecordIds()
}

export const loadTasks = async (): Promise<IDatasetControlStore> => {
    const provider = new MemoryDataProvider({
        dataSource: TASKS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'task', LogicalName: 'task' },
    })
    provider.setSelectedRecordIds(['t2', 't3'])
    return { provider }
}
`,Rr=`import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGrid } from '@talxis/base-controls'
import { loadInvoices } from './invoices'

const MAX_DISCOUNT = 15

const onSetup = (grid: IGrid) => {
    grid.validation.hooks.result.add((result, { record, columnName }) => {
        if (columnName === 'discount' && Number(record.getValue('discount')) > MAX_DISCOUNT) {
            result.error = true
            result.errorMessage = \`A discount over \${record.getDataProvider().getFormatting().formatPercent(MAX_DISCOUNT / 100, 0)} needs the finance director to approve it.\`
        }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={loadInvoices} height='300px'>
    <DatasetControl.Header>
        <DatasetControl.Header.End>
            <DatasetControl.Ribbon />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Ir=`import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'invoice', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 190 },
    { name: 'issued', displayName: 'Issued', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'discount', displayName: 'Discount (%)', dataType: DataTypes.Decimal, metadata: { Precision: 0 }, visualSizeFactor: 120 },
]

const daysAgo = (days: number) => dayjs().startOf('day').subtract(days, 'day').format('YYYY-MM-DD')

const INVOICES = [
    { id: 'i1', invoice: 'INV-1041', customer: 'Alpine Outfitters', issued: daysAgo(12), amount: 4820, discount: 5 },
    { id: 'i2', invoice: 'INV-1042', customer: 'Baltic Coffee Roasters', issued: daysAgo(9), amount: 1260, discount: 0 },
    { id: 'i3', invoice: 'INV-1043', customer: 'Danube Print House', issued: daysAgo(6), amount: 7340, discount: 25 },
    { id: 'i4', invoice: 'INV-1044', customer: 'Moravia Bikes', issued: daysAgo(3), amount: 2190, discount: 10 },
    { id: 'i5', invoice: 'INV-1045', customer: 'Tatra Ceramics', issued: daysAgo(1), amount: 3580, discount: 0 },
]

export const loadInvoices = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: INVOICES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'invoice', LogicalName: 'invoice' },
    }),
})
`,Nr=`import React from 'react'
import { App, CZECH_LABELS, Form } from '@talxis/base-controls'
import { customer } from './customer'

const FIELDS = ['name', 'telephone', 'branches', 'customersince', 'ordertime', 'isactive']

const GridExample = () => <App userSettings={{ lcid: 1029, formatInfoCultureName: 'cs-CZ' }} labels={{ labels: CZECH_LABELS }}>
    <Form.Root onLoad={async () => ({ record: customer })}>
        <Form.Ribbon />
        <Form.Section label='Zákazník' layout={{ lg: 2 }}>
            {FIELDS.map(name => <Form.Field key={name} name={name}><Form.Cell><Form.Control /></Form.Cell></Form.Field>)}
        </Form.Section>
    </Form.Root>
</App>
`,Er=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'

export const customer = createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Název', dataType: DataTypes.SingleLineText },
        { name: 'telephone', displayName: 'Telefon', dataType: DataTypes.SingleLinePhone },
        { name: 'branches', displayName: 'Počet poboček', dataType: DataTypes.WholeNone },
        { name: 'customersince', displayName: 'Zákazníkem od', dataType: DataTypes.DateAndTimeDateOnly },
        { name: 'ordertime', displayName: 'Další závoz', dataType: DataTypes.DateAndTimeDateAndTime },
        { name: 'isactive', displayName: 'Aktivní', dataType: DataTypes.TwoOptions },
    ],
    data: {
        customerid: '7c1d2e94-3b5a-4f60-8d2e-1a9b0c4d5e6f',
        name: 'Kavárna Slavia s.r.o.',
        telephone: '+420 224 218 493',
        branches: 3,
        customersince: '2019-04-01',
        ordertime: '2026-12-09T07:30:00',
        isactive: true,
    },
    metadata: { PrimaryIdAttribute: 'customerid', PrimaryNameAttribute: 'name' },
})
`,Pr=`import React from 'react'
import { ILanguage } from './languages'

const FLAGS: Record<ILanguage['key'], React.ReactNode> = {
    en: <>
        <rect width='60' height='40' fill='#012169' />
        <path d='M0 0L60 40M60 0L0 40' stroke='#fff' strokeWidth='8' />
        <path d='M0 0L60 40M60 0L0 40' stroke='#c8102e' strokeWidth='3' />
        <path d='M30 0V40M0 20H60' stroke='#fff' strokeWidth='12' />
        <path d='M30 0V40M0 20H60' stroke='#c8102e' strokeWidth='7' />
    </>,
    cs: <>
        <rect width='60' height='20' fill='#fff' />
        <rect y='20' width='60' height='20' fill='#d7141a' />
        <path d='M0 0L30 20L0 40Z' fill='#11457e' />
    </>,
    pl: <>
        <rect width='60' height='20' fill='#fff' />
        <rect y='20' width='60' height='20' fill='#dc143c' />
    </>,
    hu: <>
        <rect width='60' height='14' fill='#ce2939' />
        <rect y='13' width='60' height='14' fill='#fff' />
        <rect y='26' width='60' height='14' fill='#477050' />
    </>,
    sv: <>
        <rect width='60' height='40' fill='#006aa7' />
        <rect x='18' width='8' height='40' fill='#fecc00' />
        <rect y='16' width='60' height='8' fill='#fecc00' />
    </>,
}

export const Flag = (props: { language: ILanguage['key'] }) => <svg viewBox='0 0 60 40' width='24' height='16' role='presentation' style={{ borderRadius: 3, boxShadow: '0 0 0 1px rgba(0, 0, 0, 0.15)' }}>
    {FLAGS[props.language]}
</svg>
`,Lr=`import React from 'react'
import { Grid, App, createFilteringModule, createRowSelectionModule, createSortingModule, DatasetControl, usePcfContext } from '@talxis/base-controls'
import { LanguagePicker } from './LanguagePicker'
import { ILanguage, LANGUAGES } from './languages'
import { loadOrders } from './orders'

const Orders = (props: { language: ILanguage }) => {
    //dates and money are written in the culture of the PCF context
    const { formatting } = usePcfContext()

    return <DatasetControl.Root onLoad={() => loadOrders(props.language, formatting)} height='350px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule(), createFilteringModule()]} />
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <DatasetControl.PageSizeSwitcher pageSizes={[5, 10]} />
            </DatasetControl.Footer.Start>
            <DatasetControl.Footer.End>
                <DatasetControl.Pagination />
            </DatasetControl.Footer.End>
        </DatasetControl.Footer>
    </DatasetControl.Root>
}

const GridExample = () => {
    const [language, setLanguage] = React.useState(LANGUAGES[1])

    return <>
        <LanguagePicker language={language} onChange={setLanguage} />
        <App userSettings={{ lcid: language.lcid, formatInfoCultureName: language.culture }} labels={{ labels: language.labels }}>
            {/* a control keeps the words it has drawn until it mounts again */}
            <Orders key={language.key} language={language} />
        </App>
    </>
}
`,Mr=`import React from 'react'
import { Pivot, PivotItem, Stack } from '@fluentui/react'
import { Flag } from './Flag'
import { ILanguage, LANGUAGES } from './languages'

export const LanguagePicker = (props: { language: ILanguage; onChange: (language: ILanguage) => void }) => <Pivot
    headersOnly
    linkFormat='tabs'
    aria-label='Language'
    selectedKey={props.language.key}
    onLinkClick={item => props.onChange(LANGUAGES.find(language => language.key === item?.props.itemKey)!)}
    styles={{ root: { marginBottom: 12 } }}>
    {LANGUAGES.map(language => <PivotItem
        key={language.key}
        itemKey={language.key}
        headerText={language.name}
        onRenderItemLink={link => <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
            <Flag language={language.key} />
            <span>{link?.headerText}</span>
        </Stack>} />)}
</Pivot>
`,Fr=`import { CZECH_LABELS, HUNGARIAN_LABELS, POLISH_LABELS, SWEDISH_LABELS } from '@talxis/base-controls'

export interface ILanguage {
    key: 'en' | 'cs' | 'pl' | 'hu' | 'sv'
    name: string
    lcid: number
    culture: string
    labels: { [key: string]: string }
    //column, view and status names are data, translated here
    words: { order: string; customer: string; status: string; date: string; total: string; allOrders: string; notDelivered: string; statuses: string[] }
}

export const LANGUAGES: ILanguage[] = [
    {
        key: 'en', name: 'English', lcid: 1033, culture: 'en-GB', labels: {},
        words: { order: 'Order', customer: 'Customer', status: 'Status', date: 'Ordered', total: 'Total', allOrders: 'All orders', notDelivered: 'Not delivered', statuses: ['New', 'On its way', 'Delivered'] },
    },
    {
        key: 'cs', name: 'Čeština', lcid: 1029, culture: 'cs-CZ', labels: CZECH_LABELS,
        words: { order: 'Objednávka', customer: 'Zákazník', status: 'Stav', date: 'Objednáno', total: 'Celkem', allOrders: 'Všechny objednávky', notDelivered: 'Nedoručené', statuses: ['Nová', 'Na cestě', 'Doručeno'] },
    },
    {
        key: 'pl', name: 'Polski', lcid: 1045, culture: 'pl-PL', labels: POLISH_LABELS,
        words: { order: 'Zamówienie', customer: 'Klient', status: 'Status', date: 'Zamówiono', total: 'Razem', allOrders: 'Wszystkie zamówienia', notDelivered: 'Niedostarczone', statuses: ['Nowe', 'W drodze', 'Dostarczone'] },
    },
    {
        key: 'hu', name: 'Magyar', lcid: 1038, culture: 'hu-HU', labels: HUNGARIAN_LABELS,
        words: { order: 'Rendelés', customer: 'Ügyfél', status: 'Állapot', date: 'Rendelve', total: 'Összesen', allOrders: 'Minden rendelés', notDelivered: 'Nincs kézbesítve', statuses: ['Új', 'Úton', 'Kézbesítve'] },
    },
    {
        key: 'sv', name: 'Svenska', lcid: 1053, culture: 'sv-SE', labels: SWEDISH_LABELS,
        words: { order: 'Order', customer: 'Kund', status: 'Status', date: 'Beställd', total: 'Summa', allOrders: 'Alla ordrar', notDelivered: 'Ej levererade', statuses: ['Ny', 'På väg', 'Levererad'] },
    },
]
`,Ar=`import { IDatasetControlViewsStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IFormatting, MemoryDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { ILanguage } from './languages'

const ORDERS = [
    { orderid: 'o1', number: 'ORD-3101', customer: 'Café Lumière', status: 3, orderdate: '2026-11-03', total: 1249.5 },
    { orderid: 'o2', number: 'ORD-3102', customer: 'Kavárna Slavia', status: 3, orderdate: '2026-11-09', total: 864 },
    { orderid: 'o3', number: 'ORD-3103', customer: 'Bistro Wawel', status: 2, orderdate: '2026-11-21', total: 2310.75 },
    { orderid: 'o4', number: 'ORD-3104', customer: 'Gerbeaud Budapest', status: 2, orderdate: '2026-11-27', total: 3480 },
    { orderid: 'o5', number: 'ORD-3105', customer: 'Fika Södermalm', status: 1, orderdate: '2026-12-01', total: 512.4 },
    { orderid: 'o6', number: 'ORD-3106', customer: 'The Bakehouse', status: 1, orderdate: '2026-12-02', total: 1975 },
    { orderid: 'o7', number: 'ORD-3107', customer: 'Caffè Nero Bologna', status: 1, orderdate: '2026-12-03', total: 742.2 },
]

const getColumns = (language: ILanguage): IColumn[] => [
    { name: 'number', displayName: language.words.order, dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 120 },
    { name: 'customer', displayName: language.words.customer, dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    {
        name: 'status', displayName: language.words.status, dataType: DataTypes.OptionSet, visualSizeFactor: 120,
        metadata: { OptionSet: ['#0f6cbd', '#ca5010', '#107c10'].map((Color, index) => ({ Value: index + 1, Label: language.words.statuses[index], Color })) },
    },
    { name: 'orderdate', displayName: language.words.date, dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'total', displayName: language.words.total, dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

export const loadOrders = async (language: ILanguage, formatting: IFormatting): Promise<IDatasetControlViewsStore> => {
    const columns = getColumns(language)
    const provider = new MemoryDataProvider({
        dataSource: ORDERS,
        columns,
        metadata: { PrimaryIdAttribute: 'orderid', PrimaryNameAttribute: 'number', LogicalName: 'order', QuickFindColumns: ['number', 'customer'] },
        pageSize: 5,
        formatting,
    })
    //prices are in euros whatever the language
    provider.addEventListener('onRecordLoaded', record => record.expressions.setCurrencySymbolExpression('total', () => '€'))
    return {
        provider,
        getViews: async () => [{ id: 'all', name: language.words.allOrders }, { id: 'open', name: language.words.notDelivered }],
        getView: async (viewId, viewProvider) => {
            if (viewId === 'open') {
                viewProvider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: '3' }] })
            }
            return { columns }
        },
    }
}
`,Or=`import React from 'react'
import { Grid, createSortingModule, DatasetControl, LabelsProvider } from '@talxis/base-controls'
import { loadProducts } from './products'

//a new object on every render rebuilds every label
const WORDING = {
    'quickFind.searchPlaceholder': 'Find a coffee or a tea...',
    'ribbon.refresh': 'Reload',
    'gridSorting.sortTextAscending': 'A first',
    'gridSorting.sortTextDescending': 'Z first',
    'grid.noRecordsFound': 'Nothing on the shelf by that name.',
}

const GridExample = () => <LabelsProvider labels={WORDING}>
    <DatasetControl.Root onLoad={loadProducts} height='370px'>
        <DatasetControl.Header>
            <DatasetControl.Header.End>
                <DatasetControl.Ribbon />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <Grid.ClientSide enableOptionSetColors modules={[createSortingModule()]} />
        </DatasetControl.Body>
    </DatasetControl.Root>
</LabelsProvider>
`,Gr=`import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const CATEGORIES = [
    { Value: 1, Label: 'Coffee', Color: '#8a5a3b' },
    { Value: 2, Label: 'Tea', Color: '#2f7d4f' },
    { Value: 3, Label: 'Equipment', Color: '#4f6b7a' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Product', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 200 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, metadata: { OptionSet: CATEGORIES }, visualSizeFactor: 120 },
    { name: 'supplier', displayName: 'Supplier', dataType: DataTypes.SingleLineText, visualSizeFactor: 160 },
    { name: 'price', displayName: 'Price', dataType: DataTypes.Currency, visualSizeFactor: 100 },
    { name: 'stock', displayName: 'In stock', dataType: DataTypes.WholeNone, visualSizeFactor: 90 },
]

const PRODUCTS = [
    { productid: 'p1', name: 'Ethiopia Yirgacheffe, 1 kg', category: 1, supplier: 'Addis Green Coffee', price: 32.5, stock: 84 },
    { productid: 'p2', name: 'Colombia Huila, 1 kg', category: 1, supplier: 'Cafetal Andino', price: 27.9, stock: 120 },
    { productid: 'p3', name: 'Darjeeling First Flush, 250 g', category: 2, supplier: 'Himalaya Leaf', price: 18.4, stock: 36 },
    { productid: 'p4', name: 'Sencha Kagoshima, 250 g', category: 2, supplier: 'Kyushu Tea Works', price: 15.2, stock: 52 },
    { productid: 'p5', name: 'Burr grinder E65', category: 3, supplier: 'Mahlwerk', price: 1890, stock: 4 },
    { productid: 'p6', name: 'Milk jug, 600 ml', category: 3, supplier: 'Barista Supply', price: 24, stock: 65 },
]

export const loadProducts = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: PRODUCTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name', LogicalName: 'product', QuickFindColumns: ['name', 'supplier'] },
    }),
})
`,Vr=`import React from 'react'
import { Grid, createAggregationModule, createEditingModule, createFilteringModule, createGroupingModule, createRowSelectionModule, createSortingModule, DatasetControl, IGridModule } from '@talxis/base-controls'
import { DefaultButton, Stack } from '@fluentui/react'
import { loadOrders } from './orders'

const FEATURES: { key: string; text: string; iconName: string; createModule: () => IGridModule }[] = [
    { key: 'selection', text: 'Selection', iconName: 'CheckboxComposite', createModule: () => createRowSelectionModule({ mode: 'multiple' }) },
    { key: 'editing', text: 'Editing', iconName: 'Edit', createModule: () => createEditingModule() },
    { key: 'sorting', text: 'Sorting', iconName: 'Sort', createModule: () => createSortingModule() },
    { key: 'filtering', text: 'Filtering', iconName: 'Filter', createModule: () => createFilteringModule() },
    { key: 'grouping', text: 'Grouping', iconName: 'GroupList', createModule: () => createGroupingModule({ defaultExpandedLevel: 0 }) },
    { key: 'aggregation', text: 'Totals', iconName: 'Calculator', createModule: () => createAggregationModule() },
]

const GridExample = () => {
    const [enabled, setEnabled] = React.useState(['selection', 'sorting', 'grouping', 'aggregation'])
    const modules = FEATURES.filter(feature => enabled.includes(feature.key)).map(feature => feature.createModule())

    const toggle = (key: string) => setEnabled(enabled.includes(key) ? enabled.filter(candidate => candidate !== key) : [...enabled, key])

    const onLoad = () => loadOrders({ isGrouped: enabled.includes('grouping'), isTotalled: enabled.includes('aggregation') })

    return <Stack tokens={{ childrenGap: 12 }}>
        <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
            {FEATURES.map(feature => <DefaultButton
                key={feature.key}
                text={feature.text}
                iconProps={{ iconName: feature.iconName }}
                toggle
                checked={enabled.includes(feature.key)}
                onClick={() => toggle(feature.key)} />)}
        </Stack>
        {/* modules are read at mount */}
        <DatasetControl.Root key={enabled.join()} onLoad={onLoad} height='620px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors modules={modules} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Stack>
}
`,Br=`import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const REGIONS = [
    { Value: 1, Label: 'Europe', Color: '#0078d4' },
    { Value: 2, Label: 'North America', Color: '#8764b8' },
    { Value: 3, Label: 'Asia Pacific', Color: '#038387' },
]

//what grouping and totals may offer for each column
const COLUMNS: IColumn[] = [
    { name: 'order', displayName: 'Order', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'region', displayName: 'Region', dataType: DataTypes.OptionSet, metadata: { OptionSet: REGIONS, CanBeGrouped: true }, visualSizeFactor: 140 },
    { name: 'quantity', displayName: 'Quantity', dataType: DataTypes.WholeNone, metadata: { SupportedAggregations: ['sum', 'avg'] }, visualSizeFactor: 100 },
    { name: 'revenue', displayName: 'Revenue', dataType: DataTypes.Currency, metadata: { SupportedAggregations: ['sum', 'avg', 'max', 'min'] }, visualSizeFactor: 130 },
]

const ORDERS = [
    { id: 'o1', order: 'SO-5501', customer: 'Lindqvist Hotels', region: 1, quantity: 40, revenue: 18400 },
    { id: 'o2', order: 'SO-5502', customer: 'Maple Ridge Clinics', region: 2, quantity: 12, revenue: 7300 },
    { id: 'o3', order: 'SO-5503', customer: 'Sakura Logistics', region: 3, quantity: 65, revenue: 26900 },
    { id: 'o4', order: 'SO-5504', customer: 'Brightwater Schools', region: 2, quantity: 30, revenue: 12100 },
    { id: 'o5', order: 'SO-5505', customer: 'Vltava Breweries', region: 1, quantity: 18, revenue: 9650 },
    { id: 'o6', order: 'SO-5506', customer: 'Harbour City Bank', region: 3, quantity: 22, revenue: 15800 },
    { id: 'o7', order: 'SO-5507', customer: 'Rhine Valley Wines', region: 1, quantity: 9, revenue: 4200 },
]

export interface ILoadOrdersParameters {
    isGrouped: boolean
    isTotalled: boolean
}

//grouping and totals are provider state, set before it loads
export const loadOrders = async (parameters: ILoadOrdersParameters): Promise<IDatasetControlStore> => {
    const provider = new MemoryDataProvider({
        dataSource: ORDERS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'order', LogicalName: 'order' },
    })
    if (parameters.isGrouped) {
        provider.grouping.addGroupBy({ columnName: 'region', alias: 'region_group' })
    }
    if (parameters.isTotalled) {
        provider.aggregation.addAggregation({ columnName: 'revenue', alias: 'revenue_sum', aggregationFunction: 'sum' })
    }
    return { provider }
}
`,Ur=`import React from 'react'
import { Grid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createFinishedRowsModule } from './finishedRows'
import { isDone, loadTickets } from './tickets'

const GridExample = () => <DatasetControl.Root onLoad={loadTickets} height='260px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule(), createFinishedRowsModule({ isFinished: isDone, editableColumns: ['status'] })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Hr=`import { IGridModule } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'

//names the module for TypeScript, with what its onLoad returns
declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        finishedRows: void
    }
}

export interface IFinishedRowsParameters {
    isFinished: (record: IRecord) => boolean
    /** The columns a finished row may still change. */
    editableColumns?: string[]
}

/** Greys out and locks finished rows, all but the columns it is told to leave editable. */
export const createFinishedRowsModule = (parameters: IFinishedRowsParameters): IGridModule<'finishedRows'> => ({
    name: 'finishedRows',
    onLoad: grid => {
        grid.cells.hooks.theme.add((builder, { record, row }) => {
            if (row === 'record' && parameters.isFinished(record)) {
                builder.tint('#8a8886', 'strong')
            }
        })
        //the editing module may load at the same time as this one
        grid.modules.observe('editing', editing => {
            editing.locks.hooks.row.add((result, { record }) => {
                if (parameters.isFinished(record)) {
                    result.isLocked = true
                }
            })
            editing.locks.hooks.cell.add((result, { record, columnName }) => {
                if (parameters.isFinished(record) && parameters.editableColumns?.includes(columnName)) {
                    result.isLocked = false
                }
            })
        })
    },
})
`,zr=`import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, IRecord, MemoryDataProvider } from '@talxis/base-controls/data'

const RESOLVED = 3
const CLOSED = 4

const STATUSES = [
    { Value: 1, Label: 'New', Color: '#0078d4' },
    { Value: 2, Label: 'Open', Color: '#c19c00' },
    { Value: RESOLVED, Label: 'Resolved', Color: '#107c10' },
    { Value: CLOSED, Label: 'Closed', Color: '#605e5c' },
]

const PRIORITIES = [
    { Value: 1, Label: 'High', Color: '#d13438' },
    { Value: 2, Label: 'Normal', Color: '#0078d4' },
    { Value: 3, Label: 'Low', Color: '#605e5c' },
]

const COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Ticket', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 230 },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, metadata: { OptionSet: PRIORITIES }, visualSizeFactor: 100 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'agent', displayName: 'Agent', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'opened', displayName: 'Opened', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

const daysAgo = (days: number) => dayjs().startOf('day').subtract(days, 'day').format('YYYY-MM-DD')

const TICKETS = [
    { id: 'k1', subject: 'Printer offline on floor 3', priority: 2, status: 2, agent: 'Omar Haddad', opened: daysAgo(1) },
    { id: 'k2', subject: 'VPN drops every hour', priority: 1, status: CLOSED, agent: 'Sofia Rossi', opened: daysAgo(9) },
    { id: 'k3', subject: 'New laptop for Jana', priority: 3, status: 1, agent: 'Omar Haddad', opened: daysAgo(0) },
    { id: 'k4', subject: 'Shared mailbox is full', priority: 2, status: RESOLVED, agent: 'Kenji Mori', opened: daysAgo(4) },
    { id: 'k5', subject: 'Badge reader at the gate', priority: 1, status: 2, agent: 'Sofia Rossi', opened: daysAgo(2) },
]

export const isDone = (ticket: IRecord) => [RESOLVED, CLOSED].includes(Number(ticket.getValue('status')))

export const loadTickets = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: TICKETS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'subject', LogicalName: 'ticket' },
    }),
})
`,Wr=`import React from 'react'
import { Grid, createEditingModule, DatasetControl } from '@talxis/base-controls'
import { createBudgetModule } from './budget'
import { loadExpenses } from './expenses'

const GridExample = () => <DatasetControl.Root onLoad={loadExpenses} height='390px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors modules={[createEditingModule(), createBudgetModule({ limit: 6000, columnName: 'amount' })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,jr=`import React from 'react'
import { IEventSubscriber, IGridModule, useEventEmitter, useGridModule, usePcfContext, useRerender } from '@talxis/base-controls'
import { EventEmitter } from '@talxis/base-controls/data'
import { MessageBar, MessageBarType, ProgressIndicator, Stack } from '@fluentui/react'

export interface IBudgetEvents {
    /** Fires when an amount changes. */
    onSpentChanged: (spent: number) => void
}

/** What \`useGridModule('budget')\` returns. */
export interface IBudget {
    getSpent(): number
    getLimit(): number
    readonly events: IEventSubscriber<IBudgetEvents>
}

declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        budget: IBudget
    }
}

export interface IBudgetParameters {
    limit: number
    /** The column whose values are added up. */
    columnName: string
}

const BudgetBar = () => {
    const budget = useGridModule('budget')
    const { formatting } = usePcfContext()
    const { rerender } = useRerender()
    useEventEmitter<IBudgetEvents>(budget.events, 'onSpentChanged', rerender)
    const spent = budget.getSpent()
    const limit = budget.getLimit()

    return <Stack tokens={{ childrenGap: 8, padding: '8px 16px' }}>
        <ProgressIndicator
            label='Team budget'
            description={\`\${formatting.formatCurrency(spent, 0)} of \${formatting.formatCurrency(limit, 0)}\`}
            percentComplete={Math.min(spent / limit, 1)} />
        {spent > limit && <MessageBar messageBarType={MessageBarType.severeWarning}>
            Over budget by {formatting.formatCurrency(spent - limit, 0)}.
        </MessageBar>}
    </Stack>
}

/** Adds up a column against a limit and shows it in a bar under the rows. */
export const createBudgetModule = (parameters: IBudgetParameters): IGridModule<'budget'> => ({
    name: 'budget',
    onLoad: grid => {
        const provider = grid.provider
        const events = new EventEmitter<IBudgetEvents>()
        const getSpent = () => provider.getRecords().reduce((sum, record) => sum + Number(record.getValue(parameters.columnName) ?? 0), 0)
        grid.hooks.surfaces.add(surfaces => {
            surfaces.push({ key: 'budget', onRender: () => <BudgetBar /> })
        })
        //the provider outlives the grid
        grid.services.observe('gridApi', () => provider.addEventListener('onRecordColumnValueChanged', () => events.dispatchEvent('onSpentChanged', getSpent())))
        return { getSpent, getLimit: () => parameters.limit, events }
    },
})
`,Kr=`import dayjs from 'dayjs'
import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const CATEGORIES = [
    { Value: 1, Label: 'Travel', Color: '#0078d4' },
    { Value: 2, Label: 'Hotel', Color: '#8764b8' },
    { Value: 3, Label: 'Meals', Color: '#ca5010' },
    { Value: 4, Label: 'Software', Color: '#038387' },
]

const COLUMNS: IColumn[] = [
    { name: 'expense', displayName: 'Expense', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 220 },
    { name: 'employee', displayName: 'Employee', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'category', displayName: 'Category', dataType: DataTypes.OptionSet, metadata: { OptionSet: CATEGORIES }, visualSizeFactor: 110 },
    { name: 'date', displayName: 'Date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 110 },
]

const daysAgo = (days: number) => dayjs().startOf('day').subtract(days, 'day').format('YYYY-MM-DD')

const EXPENSES = [
    { id: 'x1', expense: 'Flight to the Lisbon summit', employee: 'Hana Svoboda', category: 1, date: daysAgo(14), amount: 1380 },
    { id: 'x2', expense: 'Three nights in Lisbon', employee: 'Hana Svoboda', category: 2, date: daysAgo(12), amount: 1120 },
    { id: 'x3', expense: 'Team dinner after the launch', employee: 'Arjun Patel', category: 3, date: daysAgo(8), amount: 640 },
    { id: 'x4', expense: 'Design tool licences', employee: 'Clara Weiss', category: 4, date: daysAgo(5), amount: 1250 },
    { id: 'x5', expense: 'Train to the Vienna client', employee: 'Arjun Patel', category: 1, date: daysAgo(2), amount: 480 },
]

export const loadExpenses = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: EXPENSES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'expense', LogicalName: 'expense' },
    }),
})
`,Yr=`import React from 'react'
import { createEditingModule, createRowSelectionModule, DatasetControl, Grid, IGrid, IGridCellParams, useGridCell, usePcfContext } from '@talxis/base-controls'
import { loadDeals } from './deals'

const WeightedValue = () => {
    const record = useGridCell().getRecord()
    const { formatting } = usePcfContext()
    const weighted = Number(record.getValue('value')) * Number(record.getValue('probability')) / 100
    return <Grid.Ui.ValueRenderer value={{ type: 'text', text: formatting.formatCurrency(weighted, 2) }} alignment='right' />
}

const WeightedCell = (props: IGridCellParams) => <Grid.Cell.Root {...props}>
    <Grid.Cell.Loading>
        <Grid.Cell.Control>
            <WeightedValue />
        </Grid.Cell.Control>
    </Grid.Cell.Loading>
</Grid.Cell.Root>

const onSetup = (grid: IGrid) => {
    const columns = grid.columns
    columns.hooks.definitions.add(columnDefs => {
        columnDefs.push(columns.createUnboundColDef({ colId: 'weighted', headerName: 'Weighted value', initialWidth: 150, cellRenderer: WeightedCell, context: { alignment: 'right' } }))
    })
    grid.services.observe('gridApi', () => grid.provider.addEventListener('onRecordColumnValueChanged', (_record, columnName) => {
        if (columnName === 'value' || columnName === 'probability') {
            grid.cells.render({ columnNames: ['weighted'] })
        }
    }))
}

const GridExample = () => <DatasetControl.Root onLoad={loadDeals} height='300px'>
    <DatasetControl.Body>
        <Grid.ClientSide onSetup={onSetup} enableZebra enableOptionSetColors modules={[createEditingModule(), createRowSelectionModule({ mode: 'multiple' })]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,$r=`import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const STAGES = [
    { Value: 1, Label: 'Qualify', Color: '#605e5c' },
    { Value: 2, Label: 'Propose', Color: '#0078d4' },
    { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
    { Value: 4, Label: 'Won', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Deal', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 220 },
    { name: 'owner', displayName: 'Account manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'stage', displayName: 'Stage', dataType: DataTypes.OptionSet, metadata: { OptionSet: STAGES }, visualSizeFactor: 120 },
    { name: 'value', displayName: 'Value', dataType: DataTypes.Currency, visualSizeFactor: 120 },
    { name: 'probability', displayName: 'Probability', dataType: DataTypes.WholeNone, metadata: { MinValue: 0, MaxValue: 100 }, visualSizeFactor: 180 },
]

const DEALS = [
    { dealid: 'd1', name: 'Contoso: CRM rollout', owner: 'Anna Novak', stage: 3, value: 42000, probability: 70 },
    { dealid: 'd2', name: 'Fabrikam: Support renewal', owner: 'Ben Carter', stage: 2, value: 12500, probability: 45 },
    { dealid: 'd3', name: 'Northwind: Data migration', owner: 'Chloé Martin', stage: 1, value: 28000, probability: 20 },
    { dealid: 'd4', name: 'Litware: Licence upgrade', owner: 'David Kim', stage: 4, value: 9000, probability: 100 },
    { dealid: 'd5', name: 'Tailspin Toys: Onboarding package', owner: 'Anna Novak', stage: 2, value: 16500, probability: 40 },
    { dealid: 'd6', name: 'Woodgrove Bank: CRM rollout', owner: 'Ben Carter', stage: 3, value: 61000, probability: 80 },
]

export const loadDeals = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: DEALS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'dealid', PrimaryNameAttribute: 'name', LogicalName: 'deal' },
    }),
})
`,qr=`import React from 'react'
import { DatasetControl, Map, useMapRecord } from '@talxis/base-controls'
import { loadStores, STATUSES } from './stores'

//a component, so it may call React hooks
const StorePin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => {
    const status = Number(useMapRecord().getValue('status'))
    return <Map.Ui.Marker.Pin {...props} color={STATUSES.find(option => option.Value === status)?.Color} />
}

const GridExample = () => <DatasetControl.Root onLoad={loadStores} height='440px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Map.Leaflet.Root fieldMapping={{ latitude: 'lat', longitude: 'lng' }} components={{ marker: { pin: { onRenderPin: props => <StorePin {...props} /> } } }} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,Qr=`import { IDatasetControlViewsStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider, Operators, Type } from '@talxis/base-controls/data'

export const STATUSES = [
    { Value: 1, Label: 'Planned', Color: '#8764b8' },
    { Value: 2, Label: 'Fitting out', Color: '#ca5010' },
    { Value: 3, Label: 'Open', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 180 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 120 },
    { name: 'openingdate', displayName: 'Opening date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

const STORES = [
    { storeid: 'lyon', name: 'Lyon Part-Dieu', manager: 'Camille Durand', status: 3, openingdate: '2026-04-18', lat: 45.7606, lng: 4.8597 },
    { storeid: 'porto', name: 'Porto Ribeira', manager: 'Inês Costa', status: 3, openingdate: '2026-09-05', lat: 41.1406, lng: -8.6132 },
    { storeid: 'krakow', name: 'Kraków Kazimierz', manager: 'Marta Nowak', status: 2, openingdate: '2026-12-12', lat: 50.0517, lng: 19.945 },
    { storeid: 'ghent', name: 'Ghent Korenmarkt', manager: 'Pieter Claes', status: 2, openingdate: '2027-02-06', lat: 51.0545, lng: 3.7216 },
    { storeid: 'bologna', name: 'Bologna Santo Stefano', manager: 'Giulia Romano', status: 1, openingdate: '2027-04-24', lat: 44.4914, lng: 11.348 },
    { storeid: 'gothenburg', name: 'Gothenburg Haga', manager: 'Erik Lindqvist', status: 1, openingdate: '2027-06-05', lat: 57.6985, lng: 11.9555 },
    { storeid: 'dublin', name: 'Dublin Portobello', manager: 'Aoife Byrne', status: 1, openingdate: '2027-07-31', lat: 53.3302, lng: -6.2654 },
]

export const loadStores = async (): Promise<IDatasetControlViewsStore> => ({
    provider: new MemoryDataProvider({
        dataSource: STORES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store', QuickFindColumns: ['name', 'manager'] },
    }),
    getViews: async () => [
        { id: 'all', name: 'All stores' },
        { id: 'open', name: 'Open' },
        { id: 'coming', name: 'Coming soon' },
    ],
    getView: async (viewId, provider) => {
        if (viewId !== 'all') {
            const conditionOperator = viewId === 'open' ? Operators.Equal.Value : Operators.DoesNotEqual.Value
            provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator, value: '3' }] })
        }
        return { columns: COLUMNS }
    },
})
`,Xr=`import React from 'react'
import { IRibbonCommand, IRibbonComponents, Ribbon } from '@talxis/base-controls'
import { Label, Stack, Text } from '@fluentui/react'

const ICONS_ONLY: IRibbonComponents = {
    commandBar: {
        onRender: props => <Ribbon.Ui.CommandBar.Commands {...props} commands={props.commands.map(command => ({ ...command, iconOnly: true }))} />,
    },
}

const createCommands = (onRun: (message: string) => void): IRibbonCommand[] => [
    { id: 'send', label: 'Send invoice', icon: { name: 'Send' }, onExecute: () => onRun('INV-2093 is sent.') },
    { id: 'download', label: 'Download', icon: { name: 'Download' }, commands: [
        { id: 'pdf', label: 'As PDF', onExecute: () => onRun('INV-2093.pdf is downloading.') },
        { id: 'csv', label: 'As CSV', onExecute: () => onRun('INV-2093.csv is downloading.') },
    ] },
    { id: 'print', label: 'Print', icon: { name: 'Print' }, onExecute: () => onRun('INV-2093 is printing.') },
    { id: 'delete', label: 'Delete', icon: { name: 'Delete' }, onExecute: () => onRun('INV-2093 is deleted.') },
]

const GridExample = () => {
    const [message, setMessage] = React.useState('No command run yet.')
    return <Stack tokens={{ childrenGap: 16 }}>
        <Stack>
            <Label>Default</Label>
            <Ribbon.Root onLoad={() => createCommands(setMessage)} />
        </Stack>
        <Stack>
            <Label>Your slot: icons only</Label>
            <Ribbon.Root onLoad={() => createCommands(setMessage)} components={ICONS_ONLY} />
        </Stack>
        <Text>{message}</Text>
    </Stack>
}
`,Jr=`import React from 'react'
import { Grid, DatasetControl } from '@talxis/base-controls'
import { Label } from '@fluentui/react'
import { loadEmployees } from './employees'

const PREVIOUS_AND_NEXT: React.ComponentProps<typeof DatasetControl.Pagination>['components'] = {
    onRenderButton: props => props.target === 'first' || props.target === 'last' ? null : <DatasetControl.Ui.Pagination.Button {...props} />,
    onRenderPageCount: () => null,
}

const GridExample = () => <DatasetControl.Root onLoad={loadEmployees} height='250px'>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
    <DatasetControl.Footer>
        <DatasetControl.Footer.Start>
            <Label>Default</Label>
            <DatasetControl.Pagination />
        </DatasetControl.Footer.Start>
        <DatasetControl.Footer.End>
            <Label>Your slots</Label>
            <DatasetControl.Pagination components={PREVIOUS_AND_NEXT} />
        </DatasetControl.Footer.End>
    </DatasetControl.Footer>
</DatasetControl.Root>
`,Zr=`import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const DEPARTMENTS = [
    { Value: 1, Label: 'Stores', Color: '#0f6cbd' },
    { Value: 2, Label: 'Roastery', Color: '#8a5a3b' },
    { Value: 3, Label: 'Office', Color: '#8764b8' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Employee', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 170 },
    { name: 'department', displayName: 'Department', dataType: DataTypes.OptionSet, metadata: { OptionSet: DEPARTMENTS }, visualSizeFactor: 120 },
    { name: 'office', displayName: 'Based in', dataType: DataTypes.SingleLineText, visualSizeFactor: 120 },
    { name: 'startdate', displayName: 'Joined', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

const EMPLOYEES = [
    { employeeid: 'e1', name: 'Marta Nowak', department: 1, office: 'Kraków', startdate: '2021-03-01' },
    { employeeid: 'e2', name: 'Camille Durand', department: 1, office: 'Lyon', startdate: '2019-09-16' },
    { employeeid: 'e3', name: 'Jonas Weber', department: 2, office: 'Hamburg', startdate: '2020-01-06' },
    { employeeid: 'e4', name: 'Inês Costa', department: 1, office: 'Porto', startdate: '2022-05-02' },
    { employeeid: 'e5', name: 'Eva Svobodová', department: 3, office: 'Prague', startdate: '2018-11-12' },
    { employeeid: 'e6', name: 'Pieter Claes', department: 1, office: 'Ghent', startdate: '2023-02-20' },
    { employeeid: 'e7', name: 'Luca Bianchi', department: 2, office: 'Bologna', startdate: '2021-07-19' },
    { employeeid: 'e8', name: 'Aoife Byrne', department: 1, office: 'Dublin', startdate: '2024-04-08' },
    { employeeid: 'e9', name: 'Erik Lindqvist', department: 3, office: 'Gothenburg', startdate: '2020-10-05' },
]

export const loadEmployees = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: EMPLOYEES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'employeeid', PrimaryNameAttribute: 'name', LogicalName: 'employee' },
        pageSize: 3,
    }),
})
`,es=`import React from 'react'
import { Grid, DatasetControl, IUiMenuButtonRenderProps } from '@talxis/base-controls'
import { Pivot, PivotItem } from '@fluentui/react'
import { loadShipments } from './shipments'

const ViewTabs = (props: IUiMenuButtonRenderProps) => {
    const views = props.groups.flatMap(group => group.commands)
    return <Pivot
        selectedKey={props.selectedKey ?? null}
        onLinkClick={item => views.find(view => view.key === item?.props.itemKey)?.onExecute?.()}>
        {views.map(view => <PivotItem key={view.key} itemKey={view.key} headerText={view.text} headerButtonProps={{ disabled: props.disabled }} />)}
    </Pivot>
}

const GridExample = () => <DatasetControl.Root onLoad={loadShipments} height='380px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher components={{ onRender: props => <ViewTabs {...props} /> }} />
        </DatasetControl.Header.Start>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <Grid.ClientSide enableOptionSetColors />
    </DatasetControl.Body>
</DatasetControl.Root>
`,ts=`import { IDatasetControlViewsStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider, Operators, Type } from '@talxis/base-controls/data'

const STATUSES = [
    { Value: 1, Label: 'In transit', Color: '#0f6cbd' },
    { Value: 2, Label: 'Delayed', Color: '#d13438' },
    { Value: 3, Label: 'Delivered', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'reference', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'route', displayName: 'Route', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'eta', displayName: 'Arrives', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
]

const SHIPMENTS = [
    { shipmentid: 's1', reference: 'SH-2038', route: 'Hamburg → Kraków', status: 3, eta: '2026-11-28' },
    { shipmentid: 's2', reference: 'SH-2041', route: 'Rotterdam → Kraków', status: 2, eta: '2026-12-08' },
    { shipmentid: 's3', reference: 'SH-2044', route: 'Milan → Bologna', status: 1, eta: '2026-12-09' },
    { shipmentid: 's4', reference: 'SH-2047', route: 'Antwerp → Ghent', status: 1, eta: '2026-12-11' },
    { shipmentid: 's5', reference: 'SH-2049', route: 'Bremen → Gothenburg', status: 2, eta: '2026-12-12' },
    { shipmentid: 's6', reference: 'SH-2050', route: 'Le Havre → Dublin', status: 3, eta: '2026-12-02' },
]

export const loadShipments = async (): Promise<IDatasetControlViewsStore> => ({
    provider: new MemoryDataProvider({
        dataSource: SHIPMENTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'reference', LogicalName: 'shipment' },
    }),
    getViews: async () => [
        { id: 'all', name: 'All shipments' },
        { id: '1', name: 'On the way' },
        { id: '2', name: 'Running late' },
        { id: '3', name: 'Arrived' },
    ],
    getView: async (viewId, provider) => {
        if (viewId !== 'all') {
            provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: viewId }] })
        }
        return { columns: COLUMNS }
    },
})
`,as=`import React from 'react'
import { Grid, createEditingModule, DatasetControl, IGridCellRendererComponents, IGrid } from '@talxis/base-controls'
import { ProgressIndicator, Stack } from '@fluentui/react'
import { loadProjects } from './projects'

const PROGRESS_CELL: IGridCellRendererComponents = {
    columnControl: {
        onRender: (props, defaultRender) => <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 10 }} styles={{ root: { width: '100%' } }}>
            <ProgressIndicator percentComplete={Number(props.parameters.value.raw ?? 0) / 100} styles={{ root: { flex: 1 } }} />
            {defaultRender(props)}
        </Stack>,
    },
}

const onSetup = (grid: IGrid) => {
    grid.columns.hooks.definitions.add(columnDefs => {
        const progress = columnDefs.find(colDef => colDef.colId === 'progress')!
        progress.cellRendererParams = { ...progress.cellRendererParams, components: PROGRESS_CELL }
    })
}

const GridExample = () => <DatasetControl.Root onLoad={loadProjects} height='270px'>
    <DatasetControl.Body>
        <Grid.ClientSide onSetup={onSetup} modules={[createEditingModule()]} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,ns=`import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Project', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 210 },
    { name: 'lead', displayName: 'Lead', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'due', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'progress', displayName: 'Progress', dataType: DataTypes.WholeNone, metadata: { MinValue: 0, MaxValue: 100 }, visualSizeFactor: 200 },
]

const PROJECTS = [
    { projectid: 'p1', name: 'Kraków fit-out', lead: 'Marta Nowak', due: '2026-12-10', progress: 85 },
    { projectid: 'p2', name: 'Loyalty app launch', lead: 'Ben Carter', due: '2027-01-20', progress: 40 },
    { projectid: 'p3', name: 'New espresso blend', lead: 'Giulia Romano', due: '2027-02-14', progress: 15 },
    { projectid: 'p4', name: 'Ghent lease renewal', lead: 'Pieter Claes', due: '2026-11-30', progress: 100 },
    { projectid: 'p5', name: 'Staff training, winter', lead: 'Aoife Byrne', due: '2026-12-22', progress: 60 },
]

export const loadProjects = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: PROJECTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'projectid', PrimaryNameAttribute: 'name', LogicalName: 'project' },
    }),
})
`,os=`import React from 'react'
import { Grid, DatasetControl, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { DefaultButton, Icon, PrimaryButton, Stack, Text } from '@fluentui/react'
import { loadShipments } from './shipments'

const GridExample = () => {
    const [isSent, setIsSent] = React.useState(false)
    const banner = useThemeBuilder({ theme: useTheme() }, { tint: { hue: isSent ? '#107c10' : '#d13438', strength: 'solid' } })

    return <Stack tokens={{ childrenGap: 12 }}>
        <ThemeProvider theme={banner} style={{ padding: '12px 16px', borderRadius: 8 }}>
            <Stack horizontal wrap verticalAlign='center' horizontalAlign='space-between' tokens={{ childrenGap: 12 }}>
                <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 10 }}>
                    <Icon iconName={isSent ? 'Completed' : 'Blocked2'} style={{ fontSize: 20 }} />
                    <Text>{isSent ? 'Customs papers for SH-2041 are sent.' : 'SH-2041 is held in Rotterdam: customs need its papers.'}</Text>
                </Stack>
                {!isSent && <Stack horizontal tokens={{ childrenGap: 8 }}>
                    <PrimaryButton text='Send papers' onClick={() => setIsSent(true)} />
                    <DefaultButton text='Details' />
                </Stack>}
            </Stack>
        </ThemeProvider>
        <DatasetControl.Root onLoad={loadShipments} height='260px'>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Stack>
}
`,rs=`import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const STATUSES = [
    { Value: 1, Label: 'In transit', Color: '#0f6cbd' },
    { Value: 2, Label: 'Held', Color: '#d13438' },
    { Value: 3, Label: 'Delivered', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'reference', displayName: 'Shipment', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'route', displayName: 'Route', dataType: DataTypes.SingleLineText, visualSizeFactor: 200 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'eta', displayName: 'Arrives', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'pallets', displayName: 'Pallets', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
]

const SHIPMENTS = [
    { shipmentid: 's1', reference: 'SH-2038', route: 'Hamburg → Kraków', status: 3, eta: '2026-11-28', pallets: 12 },
    { shipmentid: 's2', reference: 'SH-2041', route: 'Rotterdam → Kraków', status: 2, eta: '2026-12-08', pallets: 18 },
    { shipmentid: 's3', reference: 'SH-2044', route: 'Milan → Bologna', status: 1, eta: '2026-12-09', pallets: 7 },
    { shipmentid: 's4', reference: 'SH-2047', route: 'Antwerp → Ghent', status: 1, eta: '2026-12-11', pallets: 9 },
    { shipmentid: 's5', reference: 'SH-2050', route: 'Le Havre → Dublin', status: 1, eta: '2026-12-15', pallets: 14 },
]

export const loadShipments = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: SHIPMENTS,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'shipmentid', PrimaryNameAttribute: 'reference', LogicalName: 'shipment' },
    }),
})
`,ss=`import React from 'react'
import { Grid, AppThemeProvider, createRowSelectionModule, createSortingModule, DatasetControl, IRibbonCommand, useThemeBuilder } from '@talxis/base-controls'
import { ChoiceGroup, Stack, Text } from '@fluentui/react'
import { loadInvoices } from './invoices'

const BRAND = {
    light: { primary: '#0e7a6d', background: '#f6fbfa', text: '#14302c' },
    dark: { primary: '#4fd1b8', background: '#10201d', text: '#e3f4f0' },
}

const MODES = [
    { key: 'light', text: 'Light', iconProps: { iconName: 'Sunny' } },
    { key: 'dark', text: 'Dark', iconProps: { iconName: 'ClearNight' } },
]

const COMMANDS: IRibbonCommand[] = [
    { id: 'remind', label: 'Send reminders', icon: { name: 'Mail' }, onExecute: () => { } },
    { id: 'export', label: 'Export', icon: { name: 'Download' }, onExecute: () => { } },
]

const GridExample = () => {
    const [mode, setMode] = React.useState<'light' | 'dark'>('dark')
    const theme = useThemeBuilder({ colors: BRAND[mode] })

    return <AppThemeProvider theme={theme} style={{ padding: 16, borderRadius: 8 }}>
        <Stack horizontal wrap horizontalAlign='space-between' verticalAlign='center' tokens={{ childrenGap: 12 }}>
            <Stack>
                <Text variant='xLarge'>Invoices</Text>
                <Text style={{ color: theme.semanticColors.bodySubtext }}>November and December</Text>
            </Stack>
            <ChoiceGroup selectedKey={mode} options={MODES} onChange={(_, option) => setMode(option?.key === 'light' ? 'light' : 'dark')} />
        </Stack>
        <DatasetControl.Root key={theme.id} onLoad={loadInvoices} height='390px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon onLoad={() => COMMANDS} />
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors enableZebra modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule()]} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </AppThemeProvider>
}
`,is=`import { IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const STATUSES = [
    { Value: 1, Label: 'Paid', Color: '#107c10' },
    { Value: 2, Label: 'Due', Color: '#c19c00' },
    { Value: 3, Label: 'Overdue', Color: '#d13438' },
]

const COLUMNS: IColumn[] = [
    { name: 'number', displayName: 'Invoice', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 110 },
    { name: 'customer', displayName: 'Customer', dataType: DataTypes.SingleLineText, visualSizeFactor: 170 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 110 },
    { name: 'amount', displayName: 'Amount', dataType: DataTypes.Currency, visualSizeFactor: 120 },
]

const INVOICES = [
    { invoiceid: 'i1', number: 'INV-1041', customer: 'Northwind Traders', status: 1, duedate: '2026-11-14', amount: 4820 },
    { invoiceid: 'i2', number: 'INV-1042', customer: 'Fabrikam', status: 3, duedate: '2026-11-21', amount: 12350 },
    { invoiceid: 'i3', number: 'INV-1043', customer: 'Contoso Pharmaceuticals', status: 2, duedate: '2026-12-12', amount: 2190 },
    { invoiceid: 'i4', number: 'INV-1044', customer: 'Tailspin Toys', status: 2, duedate: '2026-12-18', amount: 7400 },
    { invoiceid: 'i5', number: 'INV-1045', customer: 'Litware', status: 1, duedate: '2026-11-30', amount: 960 },
    { invoiceid: 'i6', number: 'INV-1046', customer: 'Woodgrove Bank', status: 3, duedate: '2026-11-25', amount: 15800 },
]

export const loadInvoices = async (): Promise<IDatasetControlStore> => ({
    provider: new MemoryDataProvider({
        dataSource: INVOICES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'invoiceid', PrimaryNameAttribute: 'number', LogicalName: 'invoice', QuickFindColumns: ['number', 'customer'] },
    }),
})
`,ls=`import React from 'react'
import { Card, Field, ThemeProvider, useTheme, useThemeBuilder } from '@talxis/base-controls'
import { Icon, Persona, PersonaSize, Stack, SwatchColorPicker } from '@fluentui/react'

const TEAM = [
    { name: 'Marta Nowak', role: 'Store manager', status: 'On site', color: '#107c10' },
    { name: 'Pieter Claes', role: 'Fit-out lead', status: 'Travelling', color: '#0f6cbd' },
    { name: 'Giulia Romano', role: 'Buyer', status: 'On leave', color: '#ca5010' },
]

const BRANDS = [
    { id: 'espresso', label: 'Espresso', color: '#8a5a3b', darkColor: '#e0a878' },
    { id: 'berry', label: 'Berry', color: '#b4236c', darkColor: '#f28cc0' },
    { id: 'teal', label: 'Teal', color: '#038387', darkColor: '#4fd1c5' },
]

const TeamCard = () => {
    const { palette } = useTheme()
    return <Card.Root>
        <Card.Header>
            <Card.Header.Start>
                <Icon iconName='People' style={{ color: palette.themePrimary, fontSize: 18 }} />
                <Card.Title>Kraków opening team</Card.Title>
            </Card.Header.Start>
        </Card.Header>
        <Card.Body>
            <Stack tokens={{ childrenGap: 12 }}>
                {TEAM.map(person => <Stack key={person.name} horizontal horizontalAlign='space-between' verticalAlign='center'>
                    <Persona text={person.name} secondaryText={person.role} size={PersonaSize.size40} />
                    <Field.OptionSet label={person.status} color={person.color} />
                </Stack>)}
            </Stack>
        </Card.Body>
    </Card.Root>
}

const GridExample = () => {
    const [brand, setBrand] = React.useState(BRANDS[0])
    const light = useThemeBuilder({ colors: { primary: brand.color, background: '#fbf7f2', text: '#2b211a' } })
    const dark = useThemeBuilder({ colors: { primary: brand.darkColor, background: '#1e1815', text: '#f6ebe3' } })

    return <Stack tokens={{ childrenGap: 12 }}>
        <SwatchColorPicker
            columnCount={BRANDS.length}
            cellShape='circle'
            cellHeight={24}
            cellWidth={24}
            colorCells={BRANDS}
            selectedId={brand.id}
            onChange={(_, id) => setBrand(BRANDS.find(candidate => candidate.id === id) ?? BRANDS[0])} />
        <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
            <ThemeProvider theme={light} style={{ flex: '1 1 300px', padding: 16 }}>
                <TeamCard />
            </ThemeProvider>
            <ThemeProvider theme={dark} style={{ flex: '1 1 300px', padding: 16 }}>
                <TeamCard />
            </ThemeProvider>
        </Stack>
    </Stack>
}
`,ds=`import React from 'react'
import { AppThemeProvider, useThemeBuilder } from '@talxis/base-controls'
import { StoreScreen } from './StoreScreen'
import { ThemeGallery } from './ThemeGallery'
import { PRESET_THEMES } from './themes'

const GridExample = () => {
    const [preset, setPreset] = React.useState(PRESET_THEMES[1])
    const [accent, setAccent] = React.useState<string>()
    const theme = useThemeBuilder({ colors: accent ? { ...preset.colors, primary: accent } : preset.colors })

    return <AppThemeProvider theme={theme} style={{ padding: 16, borderRadius: 8 }}>
        <ThemeGallery
            preset={preset}
            accent={accent}
            onPresetChange={next => {
                setPreset(next)
                setAccent(undefined)
            }}
            onAccentChange={setAccent} />
        {/* a control reads the theme as it mounts */}
        <StoreScreen key={theme.id} />
    </AppThemeProvider>
}
`,cs=`import React from 'react'
import { Grid, createRowSelectionModule, createSortingModule, DatasetControl, Form, IRibbonCommand } from '@talxis/base-controls'
import { Stack } from '@fluentui/react'
import { krakow, loadStores } from './stores'

const COMMANDS: IRibbonCommand[] = [
    { id: 'new', label: 'New store', icon: { name: 'Add' }, onExecute: () => { } },
    { id: 'export', label: 'Export', icon: { name: 'Download' }, onExecute: () => { } },
]

const FIELDS = ['manager', 'status', 'openingdate', 'drivethrough']

export const StoreScreen = () => <Stack horizontal wrap tokens={{ childrenGap: 16 }}>
    <Stack.Item styles={{ root: { flex: '2 1 440px', minWidth: 0 } }}>
        <DatasetControl.Root onLoad={loadStores} height='390px'>
            <DatasetControl.Header>
                <DatasetControl.Header.End>
                    <DatasetControl.Ribbon onLoad={() => COMMANDS} />
                    <DatasetControl.QuickFind />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Body>
                <Grid.ClientSide enableOptionSetColors enableZebra modules={[createRowSelectionModule({ mode: 'multiple' }), createSortingModule()]} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </Stack.Item>
    <Stack.Item styles={{ root: { flex: '1 1 240px', minWidth: 0 } }}>
        <Form.Root onLoad={async () => ({ record: krakow })}>
            <Form.Ribbon />
            <Form.Section label='Kraków Kazimierz'>
                {FIELDS.map(name => <Form.Field key={name} name={name}><Form.Cell><Form.Control /></Form.Cell></Form.Field>)}
            </Form.Section>
        </Form.Root>
    </Stack.Item>
</Stack>
`,ms=`import React from 'react'
import { Callout, IThemeColors } from '@talxis/base-controls'
import { ChoiceGroup, DefaultButton, Stack, SwatchColorPicker, Text } from '@fluentui/react'
import { ACCENTS, IPresetTheme, PRESET_THEMES } from './themes'

const getPreview = ({ primary, background, text }: IThemeColors) => 'data:image/svg+xml,' + encodeURIComponent(
    \`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="56"><rect width="96" height="56" rx="4" fill="\${background}"/>\` +
    \`<rect width="96" height="12" fill="\${primary}"/><rect x="10" y="22" width="60" height="5" rx="2" fill="\${text}"/>\` +
    \`<rect x="10" y="32" width="40" height="5" rx="2" fill="\${text}" opacity="0.6"/><rect x="10" y="42" width="26" height="8" rx="2" fill="\${primary}"/></svg>\`)

const OPTIONS = PRESET_THEMES.map(preset => ({
    key: preset.name,
    text: preset.name,
    imageSrc: getPreview(preset.colors),
    selectedImageSrc: getPreview(preset.colors),
    imageSize: { width: 96, height: 56 },
}))

interface IThemeGalleryProps {
    preset: IPresetTheme
    accent?: string
    onPresetChange: (preset: IPresetTheme) => void
    onAccentChange: (accent: string) => void
}

export const ThemeGallery = (props: IThemeGalleryProps) => {
    const [isPickerOpen, setIsPickerOpen] = React.useState(false)
    const buttonRef = React.useRef<HTMLDivElement>(null)

    return <Stack horizontal wrap verticalAlign='end' tokens={{ childrenGap: 12 }} style={{ marginBottom: 16 }}>
        <ChoiceGroup
            label='Theme'
            selectedKey={props.preset.name}
            options={OPTIONS}
            onChange={(_, option) => props.onPresetChange(PRESET_THEMES.find(preset => preset.name === option?.key)!)} />
        <div ref={buttonRef}>
            <DefaultButton text='Custom accent' iconProps={{ iconName: 'Color' }} checked={!!props.accent} onClick={() => setIsPickerOpen(true)} />
        </div>
        {isPickerOpen && <Callout target={buttonRef} onDismiss={() => setIsPickerOpen(false)} setInitialFocus>
            <Stack tokens={{ childrenGap: 8, padding: 16 }}>
                <Text variant='mediumPlus'>Accent on {props.preset.name}</Text>
                <SwatchColorPicker
                    columnCount={4}
                    cellShape='circle'
                    cellHeight={32}
                    cellWidth={32}
                    cellMargin={10}
                    colorCells={ACCENTS}
                    selectedId={ACCENTS.find(cell => cell.color === props.accent)?.id}
                    onChange={(_, __, color) => color && props.onAccentChange(color)} />
            </Stack>
        </Callout>}
    </Stack>
}
`,us=`import { createMemoryRecord, IDatasetControlStore } from '@talxis/base-controls'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const STATUSES = [
    { Value: 1, Label: 'Planned', Color: '#8764b8' },
    { Value: 2, Label: 'Fitting out', Color: '#ca5010' },
    { Value: 3, Label: 'Open', Color: '#107c10' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 160 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 130 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'openingdate', displayName: 'Opens', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 100 },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 70 },
]

const STORES = [
    { storeid: 'lyon', name: 'Lyon Part-Dieu', manager: 'Camille Durand', status: 3, openingdate: '2026-04-18', seats: 46 },
    { storeid: 'porto', name: 'Porto Ribeira', manager: 'Inês Costa', status: 3, openingdate: '2026-09-05', seats: 38 },
    { storeid: 'krakow', name: 'Kraków Kazimierz', manager: 'Marta Nowak', status: 2, openingdate: '2026-12-12', seats: 54 },
    { storeid: 'ghent', name: 'Ghent Korenmarkt', manager: 'Pieter Claes', status: 2, openingdate: '2027-02-06', seats: 30 },
    { storeid: 'bologna', name: 'Bologna Santo Stefano', manager: 'Giulia Romano', status: 1, openingdate: '2027-04-24', seats: 42 },
    { storeid: 'dublin', name: 'Dublin Portobello', manager: 'Aoife Byrne', status: 1, openingdate: '2027-07-31', seats: 40 },
]

export const loadStores = async (): Promise<IDatasetControlStore> => {
    const provider = new MemoryDataProvider({
        dataSource: STORES,
        columns: COLUMNS,
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store', QuickFindColumns: ['name', 'manager'] },
    })
    provider.setSelectedRecordIds(['krakow'])
    return { provider }
}

export const krakow = createMemoryRecord({
    columns: [
        ...COLUMNS,
        { name: 'drivethrough', displayName: 'Drive-through', dataType: DataTypes.TwoOptions },
    ],
    data: { ...STORES[2], drivethrough: true },
    metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name' },
})
`,ps=`import { IThemeColors } from '@talxis/base-controls'

export interface IPresetTheme {
    name: string
    colors: IThemeColors
}

export const PRESET_THEMES: IPresetTheme[] = [
    { name: 'Ocean', colors: { primary: '#0f6cbd', background: '#ffffff', text: '#242424' } },
    { name: 'Espresso', colors: { primary: '#8a5a3b', background: '#fbf7f2', text: '#2b211a' } },
    { name: 'Forest', colors: { primary: '#2f7d4f', background: '#f3f8f4', text: '#17291e' } },
    { name: 'Berry', colors: { primary: '#b4236c', background: '#fdf6fa', text: '#2d1320' } },
    { name: 'Midnight', colors: { primary: '#8b8cf8', background: '#18182b', text: '#ecebff' } },
    { name: 'Ember', colors: { primary: '#ff8a3d', background: '#1e1815', text: '#f6ebe3' } },
]

export const ACCENTS = [
    { id: 'teal', label: 'Teal', color: '#038387' },
    { id: 'cobalt', label: 'Cobalt', color: '#3a5bd9' },
    { id: 'violet', label: 'Violet', color: '#7c4dff' },
    { id: 'magenta', label: 'Magenta', color: '#c239b3' },
    { id: 'crimson', label: 'Crimson', color: '#d13438' },
    { id: 'amber', label: 'Amber', color: '#c77c02' },
    { id: 'olive', label: 'Olive', color: '#6b7d1a' },
    { id: 'slate', label: 'Slate', color: '#4f6b7a' },
]
`,ys=`import React from 'react'
import dayjs from 'dayjs'
import { Stack } from '@fluentui/react'
import { Form, DateTime, usePcfContext } from '@talxis/base-controls'

const BOOKING_DAYS = 14

const GridExample = () => {
    const context = usePcfContext()
    const today = dayjs().startOf('day')
    const [booking, setBooking] = React.useState<Date | null>(today.add(3, 'day').toDate())
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label={\`Table for four, up to \${BOOKING_DAYS} days ahead\`}>
            <Form.Ui.Cell id="date" label="Date">
                <DateTime
                    context={context}
                    parameters={{ value: { raw: booking, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
                    onNotifyOutputChanged={outputs => setBooking(outputs.value instanceof Date ? outputs.value : null)}
                    onOverrideComponentProps={props => ({
                        ...props,
                        minDate: today.toDate(),
                        maxDate: today.add(BOOKING_DAYS, 'day').toDate(),
                        allowTextInput: false,
                    })} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,gs=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, DateTime, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [kickOff, setKickOff] = React.useState<Date | null>(new Date(2026, 2, 16, 9, 30))
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Project kick-off">
            <Form.Ui.Cell id="starts" label="Starts at">
                <DateTime
                    context={context}
                    parameters={{ value: { raw: kickOff, attributes: { Format: 'DateAndTime', Behavior: 1 } } }}
                    onNotifyOutputChanged={outputs => setKickOff(outputs.value instanceof Date ? outputs.value : null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,hs=`import React from 'react'
import { Form, DateTime, PcfContextProvider, usePcfContext } from '@talxis/base-controls'

const CULTURES = [
    { name: 'Manager in London', culture: 'en-GB', lcid: 2057 },
    { name: 'Manager in New York', culture: 'en-US', lcid: 1033 },
    { name: 'Manager in Prague', culture: 'cs-CZ', lcid: 1029 },
]

interface IOpeningFieldProps {
    opening: Date | null
    onChange: (opening: Date | null) => void
}

const OpeningField = (props: IOpeningFieldProps) => {
    const context = usePcfContext()
    return <DateTime
        context={context}
        parameters={{ value: { raw: props.opening, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
        onNotifyOutputChanged={outputs => props.onChange(outputs.value instanceof Date ? outputs.value : null)} />
}

const GridExample = () => {
    const [opening, setOpening] = React.useState<Date | null>(new Date(2026, 2, 16))
    return <Form.Ui.Section label="Store opening" cellLabelPosition="Top">
        {CULTURES.map(culture => <Form.Ui.Cell key={culture.culture} id={culture.culture} label={culture.name}>
            <PcfContextProvider userSettings={{ lcid: culture.lcid, formatInfoCultureName: culture.culture }}>
                <OpeningField opening={opening} onChange={setOpening} />
            </PcfContextProvider>
        </Form.Ui.Cell>)}
    </Form.Ui.Section>
}
`,ks=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, DateTime, TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [delivery, setDelivery] = React.useState<Date | null>(new Date(2026, 1, 5))
    const [isDispatched, setIsDispatched] = React.useState(true)
    const deliveryContext = { ...context, mode: { ...context.mode, isControlDisabled: isDispatched } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Order 1042" layout={{ lg: 1 }}>
            <Form.Ui.Cell id="created" label="Created on">
                <DateTime
                    context={readOnlyContext}
                    parameters={{ value: { raw: new Date(2026, 0, 12, 14, 5), attributes: { Format: 'DateAndTime', Behavior: 1 } } }} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="delivery" label="Delivery on">
                <DateTime
                    context={deliveryContext}
                    parameters={{ value: { raw: delivery, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
                    onNotifyOutputChanged={outputs => setDelivery(outputs.value instanceof Date ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="dispatched" label="Dispatched">
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isDispatched, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsDispatched(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,bs=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, DateTime, usePcfContext } from '@talxis/base-controls'

const WEEKENDS = [0, 6]
const BANK_HOLIDAYS = ['2026-04-03', '2026-04-06', '2026-05-04']

const GridExample = () => {
    const context = usePcfContext()
    const [delivery, setDelivery] = React.useState<Date | null>(new Date(2026, 3, 1))
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Delivery, never at weekends or on bank holidays">
            <Form.Ui.Cell id="delivery" label="Delivery day">
                <DateTime
                    context={context}
                    parameters={{
                        value: { raw: delivery, attributes: { Format: 'DateOnly', Behavior: 2 } },
                        RestrictedDaysOfWeek: { raw: JSON.stringify(WEEKENDS) },
                        RestrictedDates: { raw: JSON.stringify(BANK_HOLIDAYS) },
                    }}
                    onNotifyOutputChanged={outputs => setDelivery(outputs.value instanceof Date ? outputs.value : null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Ss=`import React from 'react'
import dayjs from 'dayjs'
import { Stack } from '@fluentui/react'
import { Form, DateTime, Duration, usePcfContext } from '@talxis/base-controls'

const getEndError = (start: Date | null, end: Date | null) => {
    if (!end) {
        return 'Enter the day the phase ends.'
    }
    if (start && end < start) {
        return 'The phase cannot end before it starts.'
    }
    return undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [start, setStart] = React.useState<Date | null>(new Date(2026, 2, 2))
    const [end, setEnd] = React.useState<Date | null>(new Date(2026, 1, 20))
    const error = getEndError(start, end)
    const days = error ? null : dayjs(end).diff(start, 'day') + 1
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Fit-out phase">
            <Form.Ui.Cell id="start" label="Start">
                <DateTime
                    context={context}
                    parameters={{ value: { raw: start, attributes: { Format: 'DateOnly', Behavior: 2 } } }}
                    onNotifyOutputChanged={outputs => setStart(outputs.value instanceof Date ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="end" label="End">
                <DateTime
                    context={context}
                    parameters={{
                        value: { raw: end, attributes: { Format: 'DateOnly', Behavior: 2 }, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setEnd(outputs.value instanceof Date ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="length" label="Length">
                <Duration context={readOnlyContext} parameters={{ value: { raw: days === null ? null : days * 24 * 60 } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,fs=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Duration, usePcfContext } from '@talxis/base-controls'
import { AGENDA, IAgendaItem } from './agenda'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [agenda, setAgenda] = React.useState<IAgendaItem[]>(AGENDA)
    const total = agenda.reduce((sum, item) => sum + (item.minutes ?? 0), 0)
    const setMinutes = (id: string, minutes: number | null) => setAgenda(current => current.map(item => item.id === id ? { ...item, minutes } : item))
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Launch workshop agenda" labelWidth={160}>
            {agenda.map(item => <Form.Ui.Cell key={item.id} id={item.id} label={item.topic}>
                <Duration
                    context={context}
                    parameters={{ value: { raw: item.minutes } }}
                    onNotifyOutputChanged={outputs => setMinutes(item.id, typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>)}
            <Form.Ui.Cell id="total" label="Total">
                <Duration context={readOnlyContext} parameters={{ value: { raw: total } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,vs=`export interface IAgendaItem {
    id: string
    topic: string
    minutes: number | null
}

export const AGENDA: IAgendaItem[] = [
    { id: 'welcome', topic: 'Welcome and coffee', minutes: 15 },
    { id: 'demo', topic: 'Product demo', minutes: 90 },
    { id: 'questions', topic: 'Questions', minutes: 30 },
]
`,Cs=`import React from 'react'
import { Stack, Text, useTheme } from '@fluentui/react'
import { Form, Duration, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [minutes, setMinutes] = React.useState<number | null>(null)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Sourdough loaf">
            <Form.Ui.Cell id="baking" label="Baking time">
                <Duration
                    context={context}
                    parameters={{
                        value: { raw: minutes },
                        DurationOptions: { raw: JSON.stringify([20, 30, 45, 60, 90]) },
                    }}
                    onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)}
                    onOverrideComponentProps={props => ({
                        ...props,
                        placeholder: 'Type or pick, such as 40 minutes',
                        onRenderOption: (option, defaultRender) => <Stack horizontal verticalAlign="center" tokens={{ childrenGap: 8 }}>
                            {defaultRender?.(option)}
                            <Text variant="small" styles={{ root: { color: theme.semanticColors.bodySubtext } }}>{option?.key} min</Text>
                        </Stack>,
                    })} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Ts=`import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { Form, Duration, usePcfContext } from '@talxis/base-controls'

const SLOT_LENGTHS = [15, 30, 45, 60, 90, 120]
const STARTS_AT = 9 * 60

const formatTime = (minutes: number) => \`\${Math.floor(minutes / 60)}:\${String(minutes % 60).padStart(2, '0')}\`
const toMinutes = (value: unknown) => typeof value === 'number' ? value : null

const GridExample = () => {
    const context = usePcfContext()
    const [treatment, setTreatment] = React.useState<number | null>(30)
    const [exercises, setExercises] = React.useState<number | null>(15)
    const endsAt = STARTS_AT + (treatment ?? 0) + (exercises ?? 0)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Physiotherapy with Dr. Eva Horáková">
            <Form.Ui.Cell id="treatment" label="Treatment">
                <Duration
                    context={context}
                    parameters={{ value: { raw: treatment }, DurationOptions: { raw: JSON.stringify(SLOT_LENGTHS) } }}
                    onNotifyOutputChanged={outputs => setTreatment(toMinutes(outputs.value))} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="exercises" label="Exercises">
                <Duration
                    context={context}
                    parameters={{ value: { raw: exercises }, DurationOptions: { raw: JSON.stringify(SLOT_LENGTHS) } }}
                    onNotifyOutputChanged={outputs => setExercises(toMinutes(outputs.value))} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="time" label="Visit">
                <Text>{formatTime(STARTS_AT)} to {formatTime(endsAt)}</Text>
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,xs=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Duration, TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [minutes, setMinutes] = React.useState<number | null>(135)
    const [isApproved, setIsApproved] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isApproved } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Jan Kovář, timesheet for week 6" layout={{ lg: 1 }}>
            <Form.Ui.Cell id="logged" label="Café fit-out">
                <Duration
                    context={lockedContext}
                    parameters={{ value: { raw: minutes } }}
                    onNotifyOutputChanged={outputs => setMinutes(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="approved" label="Approved">
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isApproved, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsApproved(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,ws=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Duration, DURATION_LABELS, LabelsProvider, translateLabels, usePcfContext } from '@talxis/base-controls'

const SHORT_UNITS = translateLabels(DURATION_LABELS, {
    'duration.minuteWords': 'm, min, mins, minute, minutes',
    'duration.hourWords': 'h, hr, hrs, hour, hours',
    'duration.dayWords': 'd, day, days',
})

const GridExample = () => {
    const context = usePcfContext()
    const [flight, setFlight] = React.useState<number | null>(150)
    const [train, setTrain] = React.useState<number | null>(45)
    return <LabelsProvider labels={SHORT_UNITS}>
        <Stack styles={{ root: { maxWidth: 480 } }}>
            <Form.Ui.Section label="Trip to Lisbon">
                <Form.Ui.Cell id="flight" label="Flight">
                    <Duration
                        context={context}
                        parameters={{ value: { raw: flight } }}
                        onNotifyOutputChanged={outputs => setFlight(typeof outputs.value === 'number' ? outputs.value : null)} />
                </Form.Ui.Cell>
                <Form.Ui.Cell id="train" label="Train to the hotel">
                    <Duration
                        context={context}
                        parameters={{ value: { raw: train } }}
                        onNotifyOutputChanged={outputs => setTrain(typeof outputs.value === 'number' ? outputs.value : null)} />
                </Form.Ui.Cell>
            </Form.Ui.Section>
        </Stack>
    </LabelsProvider>
}
`,Ds=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Duration, TextField, usePcfContext } from '@talxis/base-controls'

const MAX_MINUTES = 4 * 60

const getLengthError = (minutes: number | string | null) => {
    if (typeof minutes === 'string') {
        return 'Enter a duration, such as 45 minutes or 2 hours.'
    }
    return minutes !== null && minutes > MAX_MINUTES ? 'A workshop lasts 4 hours at most.' : undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const [title, setTitle] = React.useState<string | null>('Latte art for beginners')
    const [minutes, setMinutes] = React.useState<number | string | null>(300)
    const error = getLengthError(minutes)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="New workshop">
            <Form.Ui.Cell id="title" label="Title">
                <TextField
                    context={context}
                    parameters={{ value: { raw: title, type: 'SingleLine.Text' } }}
                    onNotifyOutputChanged={outputs => setTitle(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="length" label="Length">
                <Duration
                    context={context}
                    parameters={{
                        value: { raw: typeof minutes === 'number' ? minutes : null, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setMinutes(outputs.value ?? null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,_s=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, Duration, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [minutes, setMinutes] = React.useState<number | null>(3 * 8 * 60)
    const onChange = (value: unknown) => setMinutes(typeof value === 'number' ? value : null)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Estimated effort" labelWidth={160}>
            <Form.Ui.Cell id="working-days" label="In 8-hour days">
                <Duration
                    context={context}
                    parameters={{ value: { raw: minutes }, HoursPerDay: { raw: 8 } }}
                    onNotifyOutputChanged={outputs => onChange(outputs.value)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="calendar-days" label="In 24-hour days">
                <Duration
                    context={context}
                    parameters={{ value: { raw: minutes } }}
                    onNotifyOutputChanged={outputs => onChange(outputs.value)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="minutes" label="Minutes you get">
                <Decimal context={readOnlyContext} parameters={{ value: { raw: minutes, type: 'Whole.None' } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Rs=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, TextField, usePcfContext } from '@talxis/base-controls'
import { CUSTOMERS, describeTables, IRecordReference, searchCustomers } from './customers'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [value, setValue] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-1001', name: 'Contoso Coffee' }])
    const customer = CUSTOMERS.find(candidate => candidate.id === value[0]?.id)
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='New order' layout={{ lg: 1 }}>
            <Form.Ui.Cell label='Customer'>
                <Lookup
                    context={context}
                    parameters={{
                        value: { raw: value, attributes: { Targets: ['account'], DisplayName: 'customers' }, getAllViews: async () => [] },
                        IsInlineNewEnabled: { raw: false },
                        EnableNavigation: { raw: false },
                    }}
                    onSearch={searchCustomers}
                    onNotifyOutputChanged={outputs => setValue(outputs.value ?? [])} />
            </Form.Ui.Cell>
            <Form.Ui.Cell label='Ships to' id='ships-to'>
                <TextField context={readOnlyContext} parameters={{ value: { raw: customer?.city ?? null, type: 'SingleLine.Text' } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Is=`export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

interface ICustomer {
    id: string
    name: string
    city: string
}

export const CUSTOMERS: ICustomer[] = [
    { id: 'a-1001', name: 'Contoso Coffee', city: 'Seattle' },
    { id: 'a-1002', name: 'Fabrikam Bakery', city: 'Portland' },
    { id: 'a-1003', name: 'Northwind Traders', city: 'Vancouver' },
    { id: 'a-1004', name: 'Fourth Coffee', city: 'Denver' },
    { id: 'a-1005', name: 'Tailspin Toys', city: 'Austin' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'account', DisplayName: 'Customer', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' }),
    })
}

export const searchCustomers = async (entityNames: string[], query: string) => CUSTOMERS
    .filter(customer => customer.name.toLowerCase().includes(query.toLowerCase()))
    .map(customer => ({ entityType: 'account', id: customer.id, name: customer.name }))
`,Ns=`import React from 'react'
import { Stack, useTheme } from '@fluentui/react'
import { Form, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, PRODUCTS, searchProducts } from './products'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const withProduct = <T extends { key: string | number }>(item: T) => {
        const product = PRODUCTS.find(candidate => candidate.id === item.key)
        return { ...item, secondaryText: product && \`\${product.sku} · \${context.formatting.formatCurrency(product.price)}\`, iconProps: { iconName: product?.icon } }
    }
    const withProducts = async <T extends { key: string | number }>(items: T[] | PromiseLike<T[]>) => (await items).map(withProduct)
    describeTables()
    const [product, setProduct] = React.useState<IRecordReference[]>([{ entityType: 'product', id: 'pr-02', name: 'Wireless headset' }])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Quote line'>
            <Form.Ui.Cell label='Product'>
                <Lookup
                    context={context}
                    parameters={{
                        value: { raw: product, attributes: { Targets: ['product'], DisplayName: 'the catalogue' }, getAllViews: async () => [] },
                        IsInlineNewEnabled: { raw: false },
                        EnableNavigation: { raw: false },
                    }}
                    onSearch={searchProducts}
                    onNotifyOutputChanged={outputs => setProduct(outputs.value ?? [])}
                    onOverrideComponentProps={props => ({
                        ...props,
                        onResolveSuggestions: (filter, selected) => withProducts(props.onResolveSuggestions(filter, selected)),
                        onEmptyResolveSuggestions: selected => withProducts(props.onEmptyResolveSuggestions?.(selected) ?? []),
                        selectedItems: props.selectedItems?.map(item => ({ ...withProduct(item), itemBackgroundColor: theme.palette.themeLighter })),
                    })} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Es=`export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

interface IProduct {
    id: string
    name: string
    sku: string
    price: number
    icon: string
}

export const PRODUCTS: IProduct[] = [
    { id: 'pr-01', name: 'Desk lamp', sku: 'LMP-200', price: 49, icon: 'Lightbulb' },
    { id: 'pr-02', name: 'Wireless headset', sku: 'HDS-410', price: 129, icon: 'Headset' },
    { id: 'pr-03', name: 'Laser printer', sku: 'PRN-880', price: 349, icon: 'Print' },
    { id: 'pr-04', name: 'Webcam HD', sku: 'CAM-120', price: 89, icon: 'Camera' },
    { id: 'pr-05', name: '27" monitor', sku: 'MON-270', price: 299, icon: 'TVMonitor' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'product', DisplayName: 'Product', PrimaryIdAttribute: 'productid', PrimaryNameAttribute: 'name' }),
    })
}

export const searchProducts = async (entityNames: string[], query: string) => PRODUCTS
    .filter(product => product.name.toLowerCase().includes(query.toLowerCase()))
    .map(product => ({ entityType: 'product', id: product.id, name: product.name }))
`,Ps=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, PEOPLE, searchPeople } from './people'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [attendees, setAttendees] = React.useState<IRecordReference[]>(PEOPLE.slice(0, 3))
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label='Quarterly review'>
            <Form.Ui.Cell label='Attendees'>
                <Lookup
                    context={context}
                    parameters={{
                        value: { raw: attendees, attributes: { Targets: ['contact'], DisplayName: 'people' }, getAllViews: async () => [] },
                        MultipleEnabled: { raw: true },
                        IsInlineNewEnabled: { raw: false },
                        EnableNavigation: { raw: false },
                    }}
                    onSearch={searchPeople}
                    onNotifyOutputChanged={outputs => setAttendees(outputs.value ?? [])} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Ls=`export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

export const PEOPLE: IRecordReference[] = [
    { entityType: 'contact', id: 'p-01', name: 'Ana Bowman' },
    { entityType: 'contact', id: 'p-02', name: 'Ravi Patel' },
    { entityType: 'contact', id: 'p-03', name: 'Mia Chen' },
    { entityType: 'contact', id: 'p-04', name: 'Jonas Weber' },
    { entityType: 'contact', id: 'p-05', name: 'Sofia Rossi' },
    { entityType: 'contact', id: 'p-06', name: 'Omar Haddad' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'contact', DisplayName: 'Person', PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' }),
    })
}

export const searchPeople = async (entityNames: string[], query: string) => PEOPLE
    .filter(person => (person.name ?? '').toLowerCase().includes(query.toLowerCase()))
`,Ms=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, ISupplier, searchSuppliers, SUPPLIERS } from './suppliers'
import { SupplierDialog } from './SupplierDialog'

interface IOpenForm {
    supplier?: ISupplier
    resolve: (saved: ISupplier[]) => void
}

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [suppliers, setSuppliers] = React.useState<ISupplier[]>(SUPPLIERS.slice(0, 2))
    const [form, setForm] = React.useState<IOpenForm>()
    const navigation = {
        ...context.navigation,
        openForm: (options: { entityId?: string }) => new Promise<{ savedEntityReference: ISupplier[] }>(resolve => setForm({
            supplier: SUPPLIERS.find(supplier => supplier.id === options.entityId),
            resolve: saved => resolve({ savedEntityReference: saved }),
        })),
    }
    const close = (saved: ISupplier[] = []) => {
        form?.resolve(saved)
        setForm(undefined)
    }
    const create = (name: string) => {
        const supplier = { entityType: 'account', id: \`s-\${Date.now()}\`, name, category: 'New supplier' }
        SUPPLIERS.push(supplier)
        close([supplier])
    }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label='Tender: office fit-out'>
            <Form.Ui.Cell label='Invited suppliers'>
                <Lookup
                    context={{ ...context, navigation }}
                    parameters={{
                        value: { raw: suppliers, attributes: { Targets: ['account'], DisplayName: 'suppliers' }, getAllViews: async () => [] },
                        MultipleEnabled: { raw: true },
                    }}
                    onSearch={searchSuppliers}
                    onNotifyOutputChanged={outputs => setSuppliers(outputs.value ?? [])} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
        {form && <SupplierDialog supplier={form.supplier} onSave={create} onClose={() => close()} />}
    </Stack>
}
`,Fs=`import React from 'react'
import { DefaultButton, Dialog, DialogFooter, PrimaryButton, TextField } from '@fluentui/react'
import { ISupplier } from './suppliers'

export interface ISupplierDialogProps {
    /** The supplier to show; a new one is asked for when it is missing. */
    supplier?: ISupplier
    onSave: (name: string) => void
    onClose: () => void
}

export const SupplierDialog = (props: ISupplierDialogProps) => {
    const [name, setName] = React.useState('')
    const { supplier } = props
    return <Dialog hidden={false} onDismiss={props.onClose} dialogContentProps={{
        title: supplier ? supplier.name : 'New supplier',
        subText: supplier ? \`\${supplier.category} · approved supplier\` : 'Your own form opens in place of the Dataverse one.',
    }}>
        {!supplier && <TextField label='Name' value={name} onChange={(event, text) => setName(text ?? '')} autoFocus />}
        <DialogFooter>
            {!supplier && <PrimaryButton text='Save' disabled={!name} onClick={() => props.onSave(name)} />}
            <DefaultButton text='Close' onClick={props.onClose} />
        </DialogFooter>
    </Dialog>
}
`,As=`export interface ISupplier {
    entityType: string
    id: string
    name?: string
    category?: string
}

export const SUPPLIERS: ISupplier[] = [
    { entityType: 'account', id: 's-01', name: 'Litware Paper', category: 'Office supplies' },
    { entityType: 'account', id: 's-02', name: 'Graphic Design Institute', category: 'Print and signage' },
    { entityType: 'account', id: 's-03', name: 'Lamna Healthcare', category: 'First aid' },
    { entityType: 'account', id: 's-04', name: 'Trey Research', category: 'Lab equipment' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'account', DisplayName: 'Supplier', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' }),
    })
}

export const searchSuppliers = async (entityNames: string[], query: string) => SUPPLIERS
    .filter(supplier => (supplier.name ?? '').toLowerCase().includes(query.toLowerCase()))
`,Os=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, TwoOptions, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, MANAGERS, searchManagers } from './people'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [approver, setApprover] = React.useState<IRecordReference[]>([MANAGERS[0]])
    const [isApproved, setIsApproved] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isApproved } }
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Expense claim EX-412' layout={{ lg: 1 }}>
            <Form.Ui.Cell label='Approved by'>
                <Lookup
                    context={lockedContext}
                    parameters={{
                        value: { raw: approver, attributes: { Targets: ['contact'], DisplayName: 'managers' }, getAllViews: async () => [] },
                        IsInlineNewEnabled: { raw: false },
                        EnableNavigation: { raw: false },
                    }}
                    onSearch={searchManagers}
                    onNotifyOutputChanged={outputs => setApprover(outputs.value ?? [])} />
            </Form.Ui.Cell>
            <Form.Ui.Cell label='Approved'>
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isApproved, attributes: { Options: [{ Value: 0, Label: 'Open', Color: '' }, { Value: 1, Label: 'Approved', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsApproved(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Gs=`export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

export const MANAGERS: IRecordReference[] = [
    { entityType: 'contact', id: 'm-01', name: 'Grace Okafor' },
    { entityType: 'contact', id: 'm-02', name: 'Lukas Novak' },
    { entityType: 'contact', id: 'm-03', name: 'Hana Sato' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'contact', DisplayName: 'Manager', PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' }),
    })
}

export const searchManagers = async (entityNames: string[], query: string) => MANAGERS
    .filter(manager => (manager.name ?? '').toLowerCase().includes(query.toLowerCase()))
`,Vs=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchCustomers } from './customers'

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [customer, setCustomer] = React.useState<IRecordReference[]>([{ entityType: 'account', id: 'a-2002', name: 'Blue Yonder Airlines' }])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Case CAS-0193'>
            <Form.Ui.Cell label='Customer'>
                <Lookup
                    context={context}
                    parameters={{
                        value: { raw: customer, attributes: { Targets: ['account', 'contact'], DisplayName: 'companies and people' }, getAllViews: async () => [] },
                        IsInlineNewEnabled: { raw: false },
                        EnableNavigation: { raw: false },
                    }}
                    onSearch={searchCustomers}
                    onNotifyOutputChanged={outputs => setCustomer(outputs.value ?? [])} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Bs=`export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

const CUSTOMERS: IRecordReference[] = [
    { entityType: 'account', id: 'a-2001', name: 'Alpine Ski House' },
    { entityType: 'account', id: 'a-2002', name: 'Blue Yonder Airlines' },
    { entityType: 'account', id: 'a-2003', name: 'Coho Winery' },
    { entityType: 'contact', id: 'c-3001', name: 'Kim Abercrombie' },
    { entityType: 'contact', id: 'c-3002', name: 'Diego Siciliani' },
    { entityType: 'contact', id: 'c-3003', name: 'Lidia Holloway' },
]

const TABLES: Record<string, object> = {
    account: { LogicalName: 'account', DisplayName: 'Company', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    contact: { LogicalName: 'contact', DisplayName: 'Person', PrimaryIdAttribute: 'contactid', PrimaryNameAttribute: 'fullname' },
}

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, { getEntityMetadata: async (entityName: string) => TABLES[entityName] })
}

export const searchCustomers = async (entityNames: string[], query: string) => CUSTOMERS
    .filter(record => entityNames.includes(record.entityType) && (record.name ?? '').toLowerCase().includes(query.toLowerCase()))
`,Us=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Lookup, usePcfContext } from '@talxis/base-controls'
import { describeTables, IRecordReference, searchCarriers } from './carriers'

//RequiredLevelEnum.ApplicationRequired
const REQUIRED = 2

const GridExample = () => {
    const context = usePcfContext()
    describeTables()
    const [carrier, setCarrier] = React.useState<IRecordReference[]>([])
    const error = carrier.length ? undefined : 'Choose who delivers this shipment.'
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Shipment SH-7781'>
            <Form.Ui.Cell label='Carrier' requiredLevel={REQUIRED}>
                <Lookup
                    context={context}
                    parameters={{
                        value: { raw: carrier, attributes: { Targets: ['account'], DisplayName: 'carriers' }, getAllViews: async () => [], error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                        IsInlineNewEnabled: { raw: false },
                        EnableNavigation: { raw: false },
                    }}
                    onSearch={searchCarriers}
                    onNotifyOutputChanged={outputs => setCarrier(outputs.value ?? [])} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Hs=`export interface IRecordReference {
    entityType: string
    id: string
    name?: string
}

const CARRIERS: IRecordReference[] = [
    { entityType: 'account', id: 'k-01', name: 'Contoso Freight' },
    { entityType: 'account', id: 'k-02', name: 'Margie\\'s Travel Cargo' },
    { entityType: 'account', id: 'k-03', name: 'Wingtip Express' },
    { entityType: 'account', id: 'k-04', name: 'Woodgrove Logistics' },
]

//outside Dataverse the lookup reads its tables' names from Xrm
export const describeTables = () => {
    Object.assign(window.Xrm.Utility, {
        getEntityMetadata: async () => ({ LogicalName: 'account', DisplayName: 'Carrier', PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' }),
    })
}

export const searchCarriers = async (entityNames: string[], query: string) => CARRIERS
    .filter(carrier => (carrier.name ?? '').toLowerCase().includes(query.toLowerCase()))
`,zs=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { LANGUAGES } from './languages'

const GridExample = () => {
    const context = usePcfContext()
    const [languages, setLanguages] = React.useState<number[] | null>([1, 2])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Sofia Rossi, support agent'>
            <Form.Ui.Cell label='Languages'>
                <MultiSelectOptionSet
                    context={context}
                    parameters={{ value: { raw: languages, attributes: { Options: LANGUAGES } } }}
                    onNotifyOutputChanged={outputs => setLanguages(outputs.value ?? null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Ws=`export const LANGUAGES = [
    { Value: 1, Label: 'English', Color: '' },
    { Value: 2, Label: 'Spanish', Color: '' },
    { Value: 3, Label: 'French', Color: '' },
    { Value: 4, Label: 'German', Color: '' },
    { Value: 5, Label: 'Japanese', Color: '' },
    { Value: 6, Label: 'Arabic', Color: '' },
]
`,js=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DIETARY_TAGS } from './tags'

const GridExample = () => {
    const context = usePcfContext()
    const [tags, setTags] = React.useState<number[] | null>([1, 3, 4])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Mango chickpea curry'>
            <Form.Ui.Cell label='Tags'>
                <MultiSelectOptionSet
                    context={context}
                    parameters={{
                        value: { raw: tags, attributes: { Options: DIETARY_TAGS } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setTags(outputs.value ?? null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Ks=`export const DIETARY_TAGS = [
    { Value: 1, Label: 'Vegan', Color: '#107c10' },
    { Value: 2, Label: 'Gluten-free', Color: '#ca5010' },
    { Value: 3, Label: 'Spicy', Color: '#d13438' },
    { Value: 4, Label: 'Bestseller', Color: '#8764b8' },
    { Value: 5, Label: 'New', Color: '#0078d4' },
]
`,Ys=`import React from 'react'
import { ActionButton, Stack, useTheme } from '@fluentui/react'
import { Form, MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS, WEEKDAYS, WEEKEND } from './days'

const GridExample = () => {
    const context = usePcfContext()
    const theme = useTheme()
    const [days, setDays] = React.useState<number[] | null>([6, 7])
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Pop-up store'>
            <Form.Ui.Cell label='Open on'>
                <MultiSelectOptionSet
                    context={context}
                    parameters={{ value: { raw: days, attributes: { Options: DAYS } } }}
                    onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)}
                    onOverrideComponentProps={props => ({
                        ...props,
                        onRenderLowerContent: () => <Stack horizontal styles={{ root: { borderTop: \`1px solid \${theme.semanticColors.bodyDivider}\` } }}>
                            <ActionButton iconProps={{ iconName: 'CalendarWorkWeek' }} text='Weekdays' onClick={() => setDays(WEEKDAYS)} />
                            <ActionButton iconProps={{ iconName: 'CalendarWeek' }} text='Weekend' onClick={() => setDays(WEEKEND)} />
                        </Stack>,
                    })} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,$s=`export const DAYS = [
    { Value: 1, Label: 'Monday', Color: '' },
    { Value: 2, Label: 'Tuesday', Color: '' },
    { Value: 3, Label: 'Wednesday', Color: '' },
    { Value: 4, Label: 'Thursday', Color: '' },
    { Value: 5, Label: 'Friday', Color: '' },
    { Value: 6, Label: 'Saturday', Color: '' },
    { Value: 7, Label: 'Sunday', Color: '' },
]

export const WEEKDAYS = [1, 2, 3, 4, 5]
export const WEEKEND = [6, 7]
`,qs=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, MultiSelectOptionSet, TwoOptions, usePcfContext } from '@talxis/base-controls'
import { CERTIFICATES } from './certificates'

const GridExample = () => {
    const context = usePcfContext()
    const [certificates, setCertificates] = React.useState<number[] | null>([1, 3])
    const [isLocked, setIsLocked] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isLocked } }
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Fourth Coffee, audited supplier' layout={{ lg: 1 }}>
            <Form.Ui.Cell label='Certificates'>
                <MultiSelectOptionSet
                    context={lockedContext}
                    parameters={{
                        value: { raw: certificates, attributes: { Options: CERTIFICATES } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setCertificates(outputs.value ?? null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell label='Locked'>
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isLocked, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsLocked(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Qs=`export const CERTIFICATES = [
    { Value: 1, Label: 'ISO 9001', Color: '#0078d4' },
    { Value: 2, Label: 'ISO 14001', Color: '#107c10' },
    { Value: 3, Label: 'Fair trade', Color: '#ca5010' },
    { Value: 4, Label: 'Organic', Color: '#498205' },
]
`,Xs=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, MultiSelectOptionSet, usePcfContext } from '@talxis/base-controls'
import { DAYS } from './days'

//RequiredLevelEnum.ApplicationRequired
const REQUIRED = 2
const MAX_DAYS = 3

const getDaysError = (days: number[] | null) => {
    if (!days?.length) {
        return 'Pick at least one delivery day.'
    }
    return days.length > MAX_DAYS ? \`We deliver on \${MAX_DAYS} days a week at most.\` : undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const [days, setDays] = React.useState<number[] | null>([1, 2, 3, 5])
    const error = getDaysError(days)
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Fresh produce plan'>
            <Form.Ui.Cell label='Delivery days' requiredLevel={REQUIRED}>
                <MultiSelectOptionSet
                    context={context}
                    parameters={{
                        value: { raw: days, attributes: { Options: DAYS }, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setDays(outputs.value ?? null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Js=`export const DAYS = [
    { Value: 1, Label: 'Monday', Color: '' },
    { Value: 2, Label: 'Tuesday', Color: '' },
    { Value: 3, Label: 'Wednesday', Color: '' },
    { Value: 4, Label: 'Thursday', Color: '' },
    { Value: 5, Label: 'Friday', Color: '' },
]
`,Zs=`import React from 'react'
import { Form, Decimal, PcfContextProvider, TextField, usePcfContext } from '@talxis/base-controls'

const CULTURES = [
    { name: 'English (US)', culture: 'en-US', lcid: 1033 },
    { name: 'German', culture: 'de-DE', lcid: 1031 },
    { name: 'Czech', culture: 'cs-CZ', lcid: 1029 },
]

interface IWeightFieldProps {
    weight: number | null
    onChange: (weight: number | null) => void
}

const WeightField = (props: IWeightFieldProps) => {
    const context = usePcfContext()
    return <Decimal
        context={context}
        parameters={{ value: { raw: props.weight, type: 'Decimal', attributes: { Precision: 2 } } }}
        onNotifyOutputChanged={outputs => props.onChange(typeof outputs.value === 'number' ? outputs.value : null)} />
}

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [weight, setWeight] = React.useState<number | null>(1250.5)
    return <Form.Ui.Section label="Shipment weight (kg)" cellLabelPosition="Top">
        {CULTURES.map(culture => <Form.Ui.Cell key={culture.culture} id={culture.culture} label={culture.name}>
            <PcfContextProvider userSettings={{ lcid: culture.lcid, formatInfoCultureName: culture.culture }}>
                <WeightField weight={weight} onChange={setWeight} />
            </PcfContextProvider>
        </Form.Ui.Cell>)}
        <Form.Ui.Cell id="you-get" label="You get">
            <TextField context={readOnlyContext} parameters={{ value: { raw: \`\${weight}\`, type: 'SingleLine.Text' } }} />
        </Form.Ui.Cell>
    </Form.Ui.Section>
}
`,ei=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, usePcfContext } from '@talxis/base-controls'
import { IInvoice, INVOICES } from './invoices'

const GridExample = () => {
    const context = usePcfContext()
    const [invoices, setInvoices] = React.useState<IInvoice[]>(INVOICES)
    const setAmount = (id: string, amount: number | null) => setInvoices(current => current.map(invoice => invoice.id === id ? { ...invoice, amount } : invoice))
    return <Stack styles={{ root: { maxWidth: 520 } }}>
        <Form.Ui.Section label="Open invoices" labelWidth={200} layout={{ lg: 1 }}>
            {invoices.map(invoice => <Form.Ui.Cell key={invoice.id} id={invoice.id} label={\`\${invoice.customer} (\${invoice.currency})\`}>
                <Decimal
                    context={context}
                    parameters={{
                        value: {
                            raw: invoice.amount,
                            type: 'Currency',
                            formatted: invoice.amount === null ? undefined : context.formatting.formatCurrency(invoice.amount, invoice.precision, invoice.symbol),
                            attributes: { Precision: invoice.precision },
                        },
                    }}
                    onNotifyOutputChanged={outputs => setAmount(invoice.id, typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>)}
        </Form.Ui.Section>
    </Stack>
}
`,ti=`export interface IInvoice {
    id: string
    customer: string
    currency: string
    symbol: string
    precision: number
    amount: number | null
}

export const INVOICES: IInvoice[] = [
    { id: 'INV-3101', customer: 'Alpine Coffee GmbH', currency: 'EUR', symbol: '€', precision: 2, amount: 12400 },
    { id: 'INV-3102', customer: 'Thames Tea Rooms', currency: 'GBP', symbol: '£', precision: 2, amount: 8950.5 },
    { id: 'INV-3103', customer: 'Kyoto Roastery', currency: 'JPY', symbol: '¥', precision: 0, amount: 1250000 },
]
`,ai=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [area, setArea] = React.useState<number | null>(86.5)
    const [rent, setRent] = React.useState<number | null>(24)
    const monthly = (area ?? 0) * (rent ?? 0)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Shop unit 4, Old Town">
            <Form.Ui.Cell id="area" label="Floor area">
                <Decimal
                    context={context}
                    parameters={{ value: { raw: area, type: 'Decimal', attributes: { Precision: 1 } } }}
                    onNotifyOutputChanged={outputs => setArea(typeof outputs.value === 'number' ? outputs.value : null)}
                    onOverrideComponentProps={props => ({ ...props, suffix: 'm²' })} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="rent" label="Rent">
                <Decimal
                    context={context}
                    parameters={{ value: { raw: rent, type: 'Decimal', attributes: { Precision: 2 } } }}
                    onNotifyOutputChanged={outputs => setRent(typeof outputs.value === 'number' ? outputs.value : null)}
                    onOverrideComponentProps={props => ({ ...props, prefix: 'EUR', suffix: 'per m²' })} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="monthly-rent" label="Monthly rent">
                <Decimal
                    context={readOnlyContext}
                    parameters={{ value: { raw: monthly, type: 'Currency', formatted: context.formatting.formatCurrency(monthly, 2, '€'), attributes: { Precision: 2 } } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,ni=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [stock, setStock] = React.useState<number | null>(1840)
    const [isCounting, setIsCounting] = React.useState(false)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: !isCounting } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Paper cups, 250 ml" layout={{ lg: 1 }}>
            <Form.Ui.Cell id="stock" label="Units in stock">
                <Decimal
                    context={lockedContext}
                    parameters={{
                        value: { raw: stock, type: 'Whole.None' },
                        EnableSpinButton: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setStock(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="count" label="Stock count">
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isCounting, attributes: { Options: [{ Value: 0, Label: 'Closed', Color: '' }, { Value: 1, Label: 'Open', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsCounting(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,oi=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, usePcfContext } from '@talxis/base-controls'

const UNIT_PRICE = 1200
const MAX_DISCOUNT = 50

const getDiscountError = (discount: number | string | null) => {
    if (typeof discount === 'string') {
        return 'Enter a number, such as 12.5.'
    }
    if (discount !== null && (discount < 0 || discount > MAX_DISCOUNT)) {
        return \`A discount is between 0 and \${MAX_DISCOUNT} %.\`
    }
    return undefined
}

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [quantity, setQuantity] = React.useState<number | null>(3)
    const [discount, setDiscount] = React.useState<number | string | null>(65)
    const error = getDiscountError(discount)
    const total = typeof discount === 'number' && !error ? (quantity ?? 0) * UNIT_PRICE * (1 - discount / 100) : null
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label={\`Espresso machine, \${context.formatting.formatCurrency(UNIT_PRICE, 0)} each\`}>
            <Form.Ui.Cell id="quantity" label="Quantity">
                <Decimal
                    context={context}
                    parameters={{ value: { raw: quantity, type: 'Whole.None' } }}
                    onNotifyOutputChanged={outputs => setQuantity(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="discount" label="Discount (%)">
                <Decimal
                    context={context}
                    parameters={{
                        value: { raw: typeof discount === 'number' ? discount : null, type: 'Decimal', attributes: { Precision: 1 }, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setDiscount(outputs.value ?? null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="total" label="Line total">
                <Decimal
                    context={readOnlyContext}
                    parameters={{ value: { raw: total, type: 'Currency', formatted: total === null ? undefined : context.formatting.formatCurrency(total, 2), attributes: { Precision: 2 } } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,ri=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, Decimal, usePcfContext } from '@talxis/base-controls'

const TICKET_PRICE = 45

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [tickets, setTickets] = React.useState<number | null>(4)
    const total = (tickets ?? 0) * TICKET_PRICE
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Jazz in the park, Saturday 7 pm">
            <Form.Ui.Cell id="tickets" label="Tickets">
                <Decimal
                    context={context}
                    parameters={{
                        value: { raw: tickets, type: 'Whole.None' },
                        EnableSpinButton: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setTickets(typeof outputs.value === 'number' ? outputs.value : null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="total" label="Total">
                <Decimal
                    context={readOnlyContext}
                    parameters={{ value: { raw: total, type: 'Currency', formatted: context.formatting.formatCurrency(total, 2), attributes: { Precision: 2 } } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,si=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, OptionSet, TextField, usePcfContext } from '@talxis/base-controls'
import { DELIVERY, SHIPPING_METHODS } from './shipping'

const GridExample = () => {
    const context = usePcfContext()
    const [method, setMethod] = React.useState<number | null>(1)
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const delivery = method ? DELIVERY[method] : undefined
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Checkout' layout={{ lg: 1 }}>
            <Form.Ui.Cell label='Shipping'>
                <OptionSet
                    context={context}
                    parameters={{ value: { raw: method, attributes: { Options: SHIPPING_METHODS } } }}
                    onNotifyOutputChanged={outputs => setMethod(outputs.value ?? null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell label='Delivery' id='delivery'>
                <TextField context={readOnlyContext} parameters={{ value: { raw: delivery ? \`\${delivery.arrives}, \${context.formatting.formatCurrency(delivery.price)}\` : null, type: 'SingleLine.Text' } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,ii=`export const SHIPPING_METHODS = [
    { Value: 1, Label: 'Standard', Color: '' },
    { Value: 2, Label: 'Express', Color: '' },
    { Value: 3, Label: 'Next day', Color: '' },
    { Value: 4, Label: 'Pick up in store', Color: '' },
]

export const DELIVERY: Record<number, { arrives: string, price: number }> = {
    1: { arrives: 'In 3 to 5 days', price: 0 },
    2: { arrives: 'In 2 days', price: 9 },
    3: { arrives: 'Tomorrow', price: 19 },
    4: { arrives: 'Ready in 2 hours', price: 0 },
}
`,li=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, OptionSet, usePcfContext } from '@talxis/base-controls'
import { DEALS, STAGES } from './deals'

const GridExample = () => {
    const context = usePcfContext()
    const [stages, setStages] = React.useState<Record<string, number | null>>(Object.fromEntries(DEALS.map(deal => [deal.id, deal.stage])))
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Pipeline' layout={{ lg: 1 }}>
            {DEALS.map(deal => <Form.Ui.Cell key={deal.id} id={deal.id} label={deal.name}>
                <OptionSet
                    context={context}
                    parameters={{
                        value: { raw: stages[deal.id], attributes: { Options: STAGES } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setStages({ ...stages, [deal.id]: outputs.value ?? null })} />
            </Form.Ui.Cell>)}
        </Form.Ui.Section>
    </Stack>
}
`,di=`export const STAGES = [
    { Value: 1, Label: 'Prospect', Color: '#8a8886' },
    { Value: 2, Label: 'Qualified', Color: '#0078d4' },
    { Value: 3, Label: 'Proposal', Color: '#8764b8' },
    { Value: 4, Label: 'Won', Color: '#107c10' },
    { Value: 5, Label: 'Lost', Color: '#d13438' },
]

export const DEALS = [
    { id: 'litware', name: 'Litware: 40 laptops', stage: 3 },
    { id: 'adatum', name: 'Adatum: support renewal', stage: 4 },
    { id: 'proseware', name: 'Proseware: pilot', stage: 2 },
]
`,ci=`import React from 'react'
import { Icon, Stack } from '@fluentui/react'
import { Form, OptionSet, usePcfContext } from '@talxis/base-controls'
import { PRIORITIES, PRIORITY_ICONS } from './priorities'

const GridExample = () => {
    const context = usePcfContext()
    const [priority, setPriority] = React.useState<number | null>(4)
    const icon = priority ? PRIORITY_ICONS[priority] : undefined
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Ticket #5531: printer offline'>
            <Form.Ui.Cell label='Priority'>
                <OptionSet
                    context={context}
                    parameters={{ value: { raw: priority, attributes: { Options: PRIORITIES } } }}
                    onNotifyOutputChanged={outputs => setPriority(outputs.value ?? null)}
                    onOverrideComponentProps={props => ({
                        ...props,
                        prefixItems: icon && [{ key: 'priority', iconProps: { iconName: icon.iconName, styles: { root: { color: icon.color } } } }],
                        onRenderOption: (option, defaultRender) => option ? <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 8 }}>
                            <Icon iconName={PRIORITY_ICONS[option.key].iconName} styles={{ root: { color: PRIORITY_ICONS[option.key].color } }} />
                            {defaultRender?.(option)}
                        </Stack> : null,
                    })} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,mi=`export const PRIORITIES = [
    { Value: 1, Label: 'Low', Color: '' },
    { Value: 2, Label: 'Normal', Color: '' },
    { Value: 3, Label: 'High', Color: '' },
    { Value: 4, Label: 'Urgent', Color: '' },
]

export const PRIORITY_ICONS: Record<string, { iconName: string, color: string }> = {
    1: { iconName: 'SortDown', color: '#8a8886' },
    2: { iconName: 'CircleRing', color: '#0078d4' },
    3: { iconName: 'SortUp', color: '#ca5010' },
    4: { iconName: 'Warning', color: '#d13438' },
}
`,ui=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, OptionSet, TwoOptions, usePcfContext } from '@talxis/base-controls'
import { INVOICE_STATUSES } from './statuses'

const GridExample = () => {
    const context = usePcfContext()
    const [status, setStatus] = React.useState<number | null>(3)
    const [isLocked, setIsLocked] = React.useState(true)
    const lockedContext = { ...context, mode: { ...context.mode, isControlDisabled: isLocked } }
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Invoice INV-2041' layout={{ lg: 1 }}>
            <Form.Ui.Cell label='Status'>
                <OptionSet
                    context={lockedContext}
                    parameters={{
                        value: { raw: status, attributes: { Options: INVOICE_STATUSES } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setStatus(outputs.value ?? null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell label='Locked'>
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: isLocked, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setIsLocked(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,pi=`export const INVOICE_STATUSES = [
    { Value: 1, Label: 'Draft', Color: '#8a8886' },
    { Value: 2, Label: 'Sent', Color: '#0078d4' },
    { Value: 3, Label: 'Paid', Color: '#107c10' },
    { Value: 4, Label: 'Overdue', Color: '#d13438' },
]
`,yi=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, OptionSet, usePcfContext } from '@talxis/base-controls'
import { RETURN_REASONS } from './reasons'

//RequiredLevelEnum.ApplicationRequired
const REQUIRED = 2

const GridExample = () => {
    const context = usePcfContext()
    const [reason, setReason] = React.useState<number | null>(null)
    const error = reason === null ? 'Tell us why you are returning it.' : undefined
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Return a trail jacket'>
            <Form.Ui.Cell label='Reason' requiredLevel={REQUIRED}>
                <OptionSet
                    context={context}
                    parameters={{
                        value: { raw: reason, attributes: { Options: RETURN_REASONS }, error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                        EnableDeleteButton: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setReason(outputs.value ?? null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,gi=`export const RETURN_REASONS = [
    { Value: 1, Label: 'Arrived damaged', Color: '' },
    { Value: 2, Label: 'Wrong size', Color: '' },
    { Value: 3, Label: 'Not as described', Color: '' },
    { Value: 4, Label: 'Changed my mind', Color: '' },
]
`,hi=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [name, setName] = React.useState<string | null>('Fabrikam Roasters')
    const [tradingName, setTradingName] = React.useState<string | null>(null)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label={name ?? 'New supplier'}>
            <Form.Ui.Cell id="company" label="Company name">
                <TextField
                    context={context}
                    parameters={{ value: { raw: name, type: 'SingleLine.Text' } }}
                    onNotifyOutputChanged={outputs => setName(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="trading-name" label="Trading name">
                <TextField
                    context={context}
                    parameters={{
                        value: { raw: tradingName, type: 'SingleLine.Text' },
                        Placeholder: { raw: 'Such as the name on the shop front' },
                    }}
                    onNotifyOutputChanged={outputs => setTradingName(outputs.value || null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,ki=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [email, setEmail] = React.useState<string | null>('lena.novak@contoso-coffee.com')
    const [phone, setPhone] = React.useState<string | null>('+420 601 234 567')
    const [website, setWebsite] = React.useState<string | null>('https://www.example.com')
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Lena Novák, head buyer">
            <Form.Ui.Cell id="email" label="Email">
                <TextField
                    context={context}
                    parameters={{ value: { raw: email, type: 'SingleLine.Email' } }}
                    onNotifyOutputChanged={outputs => setEmail(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="mobile" label="Mobile">
                <TextField
                    context={context}
                    parameters={{ value: { raw: phone, type: 'SingleLine.Phone' } }}
                    onNotifyOutputChanged={outputs => setPhone(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="website" label="Website">
                <TextField
                    context={context}
                    parameters={{ value: { raw: website, type: 'SingleLine.URL' } }}
                    onNotifyOutputChanged={outputs => setWebsite(outputs.value || null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,bi=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/base-controls'

const MAX_LENGTH = 160

const GridExample = () => {
    const context = usePcfContext()
    const [message, setMessage] = React.useState<string | null>('Hi Lena, your 12 kg of Ethiopian beans are ready to collect.')
    return <Stack styles={{ root: { maxWidth: 520 } }}>
        <Form.Ui.Section label="Text message to Lena">
            <Form.Ui.Cell id="message" label="Message">
                <TextField
                    context={context}
                    parameters={{ value: { raw: message, type: 'SingleLine.TextArea' } }}
                    onNotifyOutputChanged={outputs => setMessage(outputs.value || null)}
                    onOverrideComponentProps={props => ({
                        ...props,
                        rows: 3,
                        maxLength: MAX_LENGTH,
                        description: \`\${props.value?.length ?? 0} of \${MAX_LENGTH} characters\`,
                    })} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Si=`import React from 'react'
import { Stack, Text } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const [notes, setNotes] = React.useState<string | null>('Ring the bell at the back entrance.\\nFragile: glassware inside.')
    const [contact, setContact] = React.useState<string | null>('Marek Dvořák, the porter')
    return <Stack styles={{ root: { maxWidth: 520 } }}>
        <Form.Ui.Section label="Shipment SH-1042, Brno to Vienna" layout={{ lg: 1 }}>
            <Form.Ui.Cell id="notes" label="Delivery notes">
                <TextField
                    context={context}
                    parameters={{ value: { raw: notes, type: 'Multiple' } }}
                    onNotifyOutputChanged={outputs => setNotes(outputs.value || null)}
                    onOverrideComponentProps={props => ({ ...props, rows: 4 })} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="contact" label="Contact on site">
                <TextField
                    context={context}
                    parameters={{ value: { raw: contact } }}
                    onNotifyOutputChanged={outputs => setContact(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="slip" label="Driver's slip">
                <Stack>
                    {(notes ?? '').split('\\n').map((line, index) => <Text key={index}>{index + 1}. {line}</Text>)}
                </Stack>
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,fi=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Northwind Traders">
            <Form.Ui.Cell id="account-number" label="Account number">
                <TextField
                    context={readOnlyContext}
                    parameters={{
                        value: { raw: 'ACC-20481-NW', type: 'SingleLine.Text' },
                        EnableCopyButton: { raw: true },
                    }}
                    onOverrideComponentProps={props => ({
                        ...props,
                        clickToCopyProps: props.clickToCopyProps && { ...props.clickToCopyProps, showOnlyOnHover: false, successText: 'Copied' },
                    })} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,vi=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TextField, usePcfContext } from '@talxis/base-controls'

const EMAIL_PATTERN = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/

const getEmailError = (email: string | null) => {
    if (!email) {
        return 'Enter an email address.'
    }
    return EMAIL_PATTERN.test(email) ? undefined : 'This is not an email address.'
}

const GridExample = () => {
    const context = usePcfContext()
    const [company, setCompany] = React.useState<string | null>('Contoso Coffee')
    const [email, setEmail] = React.useState<string | null>('invoices@contoso')
    const error = getEmailError(email)
    return <Stack styles={{ root: { maxWidth: 480 } }}>
        <Form.Ui.Section label="Billing details">
            <Form.Ui.Cell id="company" label="Company">
                <TextField
                    context={context}
                    parameters={{ value: { raw: company, type: 'SingleLine.Text' } }}
                    onNotifyOutputChanged={outputs => setCompany(outputs.value || null)} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id="email" label="Invoice email">
                <TextField
                    context={context}
                    parameters={{
                        value: { raw: email, type: 'SingleLine.Email', error: !!error, errorMessage: error },
                        ShowErrorMessage: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setEmail(outputs.value || null)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Ci=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TextField, TwoOptions, usePcfContext } from '@talxis/base-controls'

const CHANNELS = [
    { key: 'email', name: 'Email' },
    { key: 'sms', name: 'Text messages' },
    { key: 'push', name: 'App alerts' },
]

const GridExample = () => {
    const context = usePcfContext()
    const [channels, setChannels] = React.useState<Record<string, boolean>>({ email: true, sms: false, push: true })
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const reachedBy = CHANNELS.filter(channel => channels[channel.key]).map(channel => channel.name).join(', ')
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Notifications' layout={{ lg: 1 }}>
            {CHANNELS.map(channel => <Form.Ui.Cell key={channel.key} id={channel.key} label={channel.name}>
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: channels[channel.key], attributes: { Options: [{ Value: 0, Label: 'Off', Color: '' }, { Value: 1, Label: 'On', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setChannels({ ...channels, [channel.key]: !!outputs.value })} />
            </Form.Ui.Cell>)}
            <Form.Ui.Cell id='reached-by' label='Reaches you by'>
                <TextField context={readOnlyContext} parameters={{ value: { raw: reachedBy || null, type: 'SingleLine.Text' } }} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Ti=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TwoOptions, usePcfContext } from '@talxis/base-controls'

const STORES = [
    { id: 'harbour', name: 'Brighton' },
    { id: 'market', name: 'Bristol' },
    { id: 'castle', name: 'Cardiff' },
]

const GridExample = () => {
    const context = usePcfContext()
    const [open, setOpen] = React.useState<Record<string, boolean>>({ harbour: true, market: true, castle: false })
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Stores today' layout={{ lg: 1 }}>
            {STORES.map(store => <Form.Ui.Cell key={store.id} id={store.id} label={store.name}>
                <TwoOptions
                    context={context}
                    parameters={{
                        value: { raw: open[store.id], attributes: { Options: [{ Value: 0, Label: 'Closed', Color: '#d13438' }, { Value: 1, Label: 'Open', Color: '#107c10' }] } },
                        EnableOptionSetColors: { raw: true },
                    }}
                    onNotifyOutputChanged={outputs => setOpen({ ...open, [store.id]: !!outputs.value })} />
            </Form.Ui.Cell>)}
        </Form.Ui.Section>
    </Stack>
}
`,xi=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, LabelsProvider, OptionSet, translateLabels, TWO_OPTIONS_LABELS, TwoOptions, usePcfContext } from '@talxis/base-controls'

const ENGLISH = 1
const CZECH = 2

const CZECH_YES_NO = translateLabels(TWO_OPTIONS_LABELS, {
    'twoOptions.yes': 'Ano',
    'twoOptions.no': 'Ne',
})

const GridExample = () => {
    const context = usePcfContext()
    const [language, setLanguage] = React.useState<number | null>(ENGLISH)
    const [hasParking, setHasParking] = React.useState(true)
    const parking = <Form.Ui.Cell label={language === CZECH ? 'Parkování' : 'Parking'}>
        <TwoOptions
            context={context}
            parameters={{ value: { raw: hasParking, attributes: { Options: [{ Value: 0, Label: '', Color: '' }, { Value: 1, Label: '', Color: '' }] } } }}
            onNotifyOutputChanged={outputs => setHasParking(!!outputs.value)} />
    </Form.Ui.Cell>
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Office in Brno' layout={{ lg: 1 }}>
            <Form.Ui.Cell label='Language'>
                <OptionSet
                    context={context}
                    parameters={{ value: { raw: language, attributes: { Options: [{ Value: ENGLISH, Label: 'English', Color: '' }, { Value: CZECH, Label: 'Čeština', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setLanguage(outputs.value ?? ENGLISH)} />
            </Form.Ui.Cell>
            {language === CZECH ? <LabelsProvider labels={CZECH_YES_NO}>{parking}</LabelsProvider> : parking}
        </Form.Ui.Section>
    </Stack>
}
`,wi=`import React from 'react'
import { Stack } from '@fluentui/react'
import { Form, TwoOptions, usePcfContext } from '@talxis/base-controls'

const GridExample = () => {
    const context = usePcfContext()
    const readOnlyContext = { ...context, mode: { ...context.mode, isControlDisabled: true } }
    const [hasConsent, setHasConsent] = React.useState(false)
    return <Stack styles={{ root: { maxWidth: 420 } }}>
        <Form.Ui.Section label='Omar Haddad, customer since 2019' layout={{ lg: 1 }}>
            <Form.Ui.Cell id='identity' label='Identity checked'>
                <TwoOptions
                    context={readOnlyContext}
                    parameters={{
                        value: { raw: true, attributes: { Options: [{ Value: 0, Label: 'Not verified', Color: '' }, { Value: 1, Label: 'Verified', Color: '' }] } },
                    }} />
            </Form.Ui.Cell>
            <Form.Ui.Cell id='consent' label='Marketing emails'>
                <TwoOptions
                    context={context}
                    parameters={{ value: { raw: hasConsent, attributes: { Options: [{ Value: 0, Label: 'No', Color: '' }, { Value: 1, Label: 'Yes', Color: '' }] } } }}
                    onNotifyOutputChanged={outputs => setHasConsent(!!outputs.value)} />
            </Form.Ui.Cell>
        </Form.Ui.Section>
    </Stack>
}
`,Di=["GridExample.tsx","LanguagePicker.tsx","Flag.tsx","languages.ts","orders.ts"],_i=["GridExample.tsx","ThemeGallery.tsx","StoreScreen.tsx","themes.ts","stores.ts"],Ri=["Fields","Controls","Customise"],Ii={Fields:["Text","Number and currency","Date and time","Duration","Lookup","Option set","Multi-select option set","Two options"],Controls:["Dataset control","Grid","Task grid and Gantt","Checklist","Form","Map","Ribbon","Runtime","Isolated frame"],Customise:["Theming","Languages","Slots","Hooks","Modules","A control of your own"]},i={"Dataset control":["Views, search and paging","Views your users save","Layout of your own","Extend it"],Grid:["Editing and validation","Work like a spreadsheet","Sort, filter, group and total","Rows, columns and selection","Big data on the server","Extend it"],Checklist:["Totals, saving and wording","Extend it"],Ribbon:["Commands that follow state","When something fails","Extend it"],"Task grid and Gantt":["Planning in the chart","People, checklists and custom columns","Views and templates","Extend it"],Form:["Fields that work together","Saving your way","Forms from Dataverse FormXml","Extend it"],Map:["Pins and popups","Map and list together","Extend it"]},Ni=Object.assign({"./controls/checklist-extend/guide.ts":y,"./controls/checklist-saving/guide.ts":g,"./controls/checklist/guide.ts":h,"./controls/dataset-control-extend/guide.ts":k,"./controls/dataset-control-layout/guide.ts":b,"./controls/dataset-control-user-views/guide.ts":S,"./controls/dataset-control-views/guide.ts":f,"./controls/dataset-control/guide.ts":v,"./controls/form-dataverse/guide.ts":C,"./controls/form-extend/guide.ts":T,"./controls/form-rules/guide.ts":x,"./controls/form-saving/guide.ts":w,"./controls/form/guide.ts":D,"./controls/grid-editing/guide.ts":_,"./controls/grid-extend/guide.ts":R,"./controls/grid-rows/guide.ts":I,"./controls/grid-server/guide.ts":N,"./controls/grid-sorting/guide.ts":E,"./controls/grid-spreadsheet/guide.ts":P,"./controls/grid/guide.ts":L,"./controls/isolated-frame/guide.ts":M,"./controls/map-extend/guide.ts":F,"./controls/map-list/guide.ts":A,"./controls/map-pins/guide.ts":O,"./controls/map/guide.ts":G,"./controls/ribbon-extend/guide.ts":V,"./controls/ribbon-failures/guide.ts":B,"./controls/ribbon-state/guide.ts":U,"./controls/ribbon/guide.ts":H,"./controls/runtime/guide.ts":z,"./controls/task-grid-and-gantt-columns/guide.ts":W,"./controls/task-grid-and-gantt-extend/guide.ts":j,"./controls/task-grid-and-gantt-planning/guide.ts":K,"./controls/task-grid-and-gantt-views/guide.ts":Y,"./controls/task-grid-and-gantt/guide.ts":$,"./customise/a-control-of-your-own/guide.ts":q,"./customise/hooks/guide.ts":Q,"./customise/languages/guide.ts":X,"./customise/modules/guide.ts":J,"./customise/slots/guide.ts":Z,"./customise/theming/guide.ts":ee,"./fields/date-and-time/guide.ts":te,"./fields/duration/guide.ts":ae,"./fields/lookup/guide.ts":ne,"./fields/multi-select-option-set/guide.ts":oe,"./fields/number-and-currency/guide.ts":re,"./fields/option-set/guide.ts":se,"./fields/text/guide.ts":ie,"./fields/two-options/guide.ts":le}),l=Object.assign({"./controls/checklist-extend/custom-check/GridExample.tsx":de,"./controls/checklist-extend/custom-check/items.ts":ce,"./controls/checklist-extend/item-command/GridExample.tsx":me,"./controls/checklist-extend/item-command/items.ts":ue,"./controls/checklist-extend/lock-finished/GridExample.tsx":pe,"./controls/checklist-extend/lock-finished/items.ts":ye,"./controls/checklist-saving/save/GridExample.tsx":ge,"./controls/checklist-saving/save/items.ts":he,"./controls/checklist-saving/totals/GridExample.tsx":ke,"./controls/checklist-saving/totals/items.ts":be,"./controls/checklist-saving/wording/GridExample.tsx":Se,"./controls/checklist-saving/wording/items.ts":fe,"./controls/checklist/basics/GridExample.tsx":ve,"./controls/checklist/basics/items.ts":Ce,"./controls/checklist/columns/GridExample.tsx":Te,"./controls/checklist/columns/items.ts":xe,"./controls/checklist/read-only/GridExample.tsx":we,"./controls/checklist/read-only/items.ts":De,"./controls/dataset-control-extend/cards/GridExample.tsx":_e,"./controls/dataset-control-extend/cards/employees.ts":Re,"./controls/dataset-control-extend/slots/GridExample.tsx":Ie,"./controls/dataset-control-extend/slots/tickets.ts":Ne,"./controls/dataset-control-extend/view-command/GridExample.tsx":Ee,"./controls/dataset-control-extend/view-command/stores.ts":Pe,"./controls/dataset-control-layout/board/GridExample.tsx":Le,"./controls/dataset-control-layout/board/tickets.ts":Me,"./controls/dataset-control-layout/narrow/GridExample.tsx":Fe,"./controls/dataset-control-layout/narrow/tickets.ts":Ae,"./controls/dataset-control-layout/narrow/views.ts":Oe,"./controls/dataset-control-user-views/default-view/GridExample.tsx":Ge,"./controls/dataset-control-user-views/default-view/stores.ts":Ve,"./controls/dataset-control-user-views/default-view/views.ts":Be,"./controls/dataset-control-user-views/save/GridExample.tsx":Ue,"./controls/dataset-control-user-views/save/tickets.ts":He,"./controls/dataset-control-user-views/save/views.ts":ze,"./controls/dataset-control-user-views/saved-search/GridExample.tsx":We,"./controls/dataset-control-user-views/saved-search/employees.ts":je,"./controls/dataset-control-user-views/saved-search/views.ts":Ke,"./controls/dataset-control-views/paging/GridExample.tsx":Ye,"./controls/dataset-control-views/paging/orders.ts":$e,"./controls/dataset-control-views/quick-find/GridExample.tsx":qe,"./controls/dataset-control-views/quick-find/products.ts":Qe,"./controls/dataset-control-views/views/GridExample.tsx":Xe,"./controls/dataset-control-views/views/tickets.ts":Je,"./controls/dataset-control/basics/GridExample.tsx":Ze,"./controls/dataset-control/basics/tickets.ts":et,"./controls/dataset-control/layout/GridExample.tsx":tt,"./controls/dataset-control/layout/stores.ts":at,"./controls/dataset-control/load-fails/GridExample.tsx":nt,"./controls/dataset-control/load-fails/invoices.ts":ot,"./controls/dataset-control/state/GridExample.tsx":rt,"./controls/dataset-control/state/employees.ts":st,"./controls/form-dataverse/save-check/GridExample.tsx":it,"./controls/form-dataverse/save-check/account.ts":lt,"./controls/form-dataverse/save-check/formXml.ts":dt,"./controls/form-dataverse/show-and-require/GridExample.tsx":ct,"./controls/form-dataverse/show-and-require/account.ts":mt,"./controls/form-dataverse/show-and-require/formXml.ts":ut,"./controls/form-extend/control/GridExample.tsx":pt,"./controls/form-extend/control/StarRating.tsx":yt,"./controls/form-extend/control/account.ts":gt,"./controls/form-extend/ribbon/AccountRibbon.tsx":ht,"./controls/form-extend/ribbon/GridExample.tsx":kt,"./controls/form-extend/ribbon/account.ts":bt,"./controls/form-extend/steps/GridExample.tsx":St,"./controls/form-extend/steps/StepTabs.tsx":ft,"./controls/form-extend/steps/account.ts":vt,"./controls/form-rules/depends/GridExample.tsx":Ct,"./controls/form-rules/depends/OrderFields.tsx":Tt,"./controls/form-rules/depends/order.ts":xt,"./controls/form-rules/fill/GridExample.tsx":wt,"./controls/form-rules/fill/company.ts":Dt,"./controls/form-rules/messages/AccountMessages.tsx":_t,"./controls/form-rules/messages/GridExample.tsx":Rt,"./controls/form-rules/messages/account.ts":It,"./controls/form-saving/auto/GridExample.tsx":Nt,"./controls/form-saving/auto/contact.ts":Et,"./controls/form-saving/confirm/DiscountCheck.tsx":Pt,"./controls/form-saving/confirm/GridExample.tsx":Lt,"./controls/form-saving/confirm/quote.ts":Mt,"./controls/form/basics/GridExample.tsx":Ft,"./controls/form/basics/account.ts":At,"./controls/form/layout/GridExample.tsx":Ot,"./controls/form/layout/account.ts":Gt,"./controls/form/read-only/GridExample.tsx":Vt,"./controls/form/read-only/invoice.ts":Bt,"./controls/form/saving/GridExample.tsx":Ut,"./controls/form/saving/account.ts":Ht,"./controls/form/validation/GridExample.tsx":zt,"./controls/form/validation/contact.ts":Wt,"./controls/grid-editing/auto-save/GridExample.tsx":jt,"./controls/grid-editing/auto-save/employees.ts":Kt,"./controls/grid-editing/locking/GridExample.tsx":Yt,"./controls/grid-editing/locking/deals.ts":$t,"./controls/grid-editing/server-refusal/GridExample.tsx":qt,"./controls/grid-editing/server-refusal/expenses.ts":Qt,"./controls/grid-editing/validation/GridExample.tsx":Xt,"./controls/grid-editing/validation/deals.ts":Jt,"./controls/grid-extend/cell-hooks/GridExample.tsx":Zt,"./controls/grid-extend/cell-hooks/shipments.ts":ea,"./controls/grid-extend/cell-slot/GridExample.tsx":ta,"./controls/grid-extend/cell-slot/deals.ts":aa,"./controls/grid-extend/days-left/GridExample.tsx":na,"./controls/grid-extend/days-left/invoices.ts":oa,"./controls/grid-extend/headers/GridExample.tsx":ra,"./controls/grid-extend/headers/products.ts":sa,"./controls/grid-extend/progress-cell/GridExample.tsx":ia,"./controls/grid-extend/progress-cell/ProgressCell.tsx":la,"./controls/grid-extend/progress-cell/ProgressMeter.tsx":da,"./controls/grid-extend/progress-cell/projects.ts":ca,"./controls/grid-extend/progress-cell/styles.ts":ma,"./controls/grid-rows/pick/GridExample.tsx":ua,"./controls/grid-rows/pick/deals.ts":pa,"./controls/grid-rows/pin/GridExample.tsx":ya,"./controls/grid-rows/pin/sales.ts":ga,"./controls/grid-rows/single/GridExample.tsx":ha,"./controls/grid-rows/single/employees.ts":ka,"./controls/grid-rows/wrap/GridExample.tsx":ba,"./controls/grid-rows/wrap/reviews.ts":Sa,"./controls/grid-server/lazy-groups/GridExample.tsx":fa,"./controls/grid-server/lazy-groups/orders.ts":va,"./controls/grid-server/requests/GridExample.tsx":Ca,"./controls/grid-server/requests/orders.ts":Ta,"./controls/grid-sorting/grouping/GridExample.tsx":xa,"./controls/grid-sorting/grouping/employees.ts":wa,"./controls/grid-sorting/open-sorted/GridExample.tsx":Da,"./controls/grid-sorting/open-sorted/invoices.ts":_a,"./controls/grid-sorting/sorting-and-filtering/GridExample.tsx":Ra,"./controls/grid-sorting/sorting-and-filtering/deals.ts":Ia,"./controls/grid-spreadsheet/copy/GridExample.tsx":Na,"./controls/grid-spreadsheet/copy/sales.ts":Ea,"./controls/grid-spreadsheet/fill/GridExample.tsx":Pa,"./controls/grid-spreadsheet/fill/rota.ts":La,"./controls/grid-spreadsheet/in-cell/GridExample.tsx":Ma,"./controls/grid-spreadsheet/in-cell/stores.ts":Fa,"./controls/grid-spreadsheet/paste/GridExample.tsx":Aa,"./controls/grid-spreadsheet/paste/products.ts":Oa,"./controls/grid/columns/GridExample.tsx":Ga,"./controls/grid/columns/deals.ts":Va,"./controls/grid/editing/GridExample.tsx":Ba,"./controls/grid/editing/invoices.ts":Ua,"./controls/grid/selection/GridExample.tsx":Ha,"./controls/grid/selection/shipments.ts":za,"./controls/isolated-frame/globals/GridExample.tsx":Wa,"./controls/isolated-frame/globals/deals.ts":ja,"./controls/isolated-frame/globals/frameScripts.ts":Ka,"./controls/isolated-frame/globals/portal.ts":Ya,"./controls/isolated-frame/page-css/GridExample.tsx":$a,"./controls/isolated-frame/page-css/deals.ts":qa,"./controls/isolated-frame/page-css/frameScripts.ts":Qa,"./controls/isolated-frame/page-css/portalCss.ts":Xa,"./controls/isolated-frame/props/GridExample.tsx":Ja,"./controls/isolated-frame/props/deals.ts":Za,"./controls/isolated-frame/props/frameScripts.ts":en,"./controls/isolated-frame/size/GridExample.tsx":tn,"./controls/isolated-frame/size/deals.ts":an,"./controls/isolated-frame/size/frameScripts.ts":nn,"./controls/map-extend/bubbles/GridExample.tsx":on,"./controls/map-extend/bubbles/SalesBubble.tsx":rn,"./controls/map-extend/bubbles/stores.ts":sn,"./controls/map-extend/jump/CityButtons.tsx":ln,"./controls/map-extend/jump/GridExample.tsx":dn,"./controls/map-extend/jump/cities.ts":cn,"./controls/map-extend/layer/DeliveriesLayer.tsx":mn,"./controls/map-extend/layer/GridExample.tsx":un,"./controls/map-extend/layer/deliveries.ts":pn,"./controls/map-extend/layer/stores.ts":yn,"./controls/map-list/in-view/GridExample.tsx":gn,"./controls/map-list/in-view/InView.tsx":hn,"./controls/map-list/in-view/stores.ts":kn,"./controls/map-list/in-view/useBoundsRecords.ts":bn,"./controls/map-list/side-by-side/GridExample.tsx":Sn,"./controls/map-list/side-by-side/SelectedPin.tsx":fn,"./controls/map-list/side-by-side/stores.ts":vn,"./controls/map-pins/pins/GridExample.tsx":Cn,"./controls/map-pins/pins/StorePin.tsx":Tn,"./controls/map-pins/pins/stores.ts":xn,"./controls/map-pins/popups/GridExample.tsx":wn,"./controls/map-pins/popups/StorePopup.tsx":Dn,"./controls/map-pins/popups/stores.ts":_n,"./controls/map/basics/GridExample.tsx":Rn,"./controls/map/basics/cities.ts":In,"./controls/map/search/GridExample.tsx":Nn,"./controls/map/search/OfficeCount.tsx":En,"./controls/map/search/offices.ts":Pn,"./controls/map/selection/GridExample.tsx":Ln,"./controls/map/selection/VenueMarker.tsx":Mn,"./controls/map/selection/useVenue.ts":Fn,"./controls/map/selection/venues.ts":An,"./controls/map/tiles/GridExample.tsx":On,"./controls/map/tiles/cities.ts":Gn,"./controls/ribbon-extend/hooks/GridExample.tsx":Vn,"./controls/ribbon-extend/hooks/invoices.ts":Bn,"./controls/ribbon-extend/icon-only/GridExample.tsx":Un,"./controls/ribbon-extend/menus/GridExample.tsx":Hn,"./controls/ribbon-extend/plain-ui/GridExample.tsx":zn,"./controls/ribbon-failures/dialog/GridExample.tsx":Wn,"./controls/ribbon-failures/in-page/GridExample.tsx":jn,"./controls/ribbon-failures/load/GridExample.tsx":Kn,"./controls/ribbon-state/disabled/GridExample.tsx":Yn,"./controls/ribbon-state/reload/GridExample.tsx":$n,"./controls/ribbon-state/running/GridExample.tsx":qn,"./controls/ribbon/basics/GridExample.tsx":Qn,"./controls/ribbon/full-bar/GridExample.tsx":Xn,"./controls/ribbon/selected-records/GridExample.tsx":Jn,"./controls/ribbon/selected-records/invoices.ts":Zn,"./controls/runtime/children/GridExample.tsx":eo,"./controls/runtime/children/employees.ts":to,"./controls/runtime/drive/GridExample.tsx":ao,"./controls/runtime/drive/shipments.ts":no,"./controls/runtime/events/GridExample.tsx":oo,"./controls/runtime/events/products.ts":ro,"./controls/runtime/execute/GridExample.tsx":so,"./controls/runtime/execute/orders.ts":io,"./controls/runtime/failures/GridExample.tsx":lo,"./controls/runtime/failures/invoices.ts":co,"./controls/task-grid-and-gantt-columns/checklists/GridExample.tsx":mo,"./controls/task-grid-and-gantt-columns/checklists/TaskChecklist.tsx":uo,"./controls/task-grid-and-gantt-columns/checklists/TaskStore.ts":po,"./controls/task-grid-and-gantt-columns/checklists/items.ts":yo,"./controls/task-grid-and-gantt-columns/checklists/tasks.ts":go,"./controls/task-grid-and-gantt-columns/custom-columns/GridExample.tsx":ho,"./controls/task-grid-and-gantt-columns/custom-columns/columns.ts":ko,"./controls/task-grid-and-gantt-columns/custom-columns/tasks.ts":bo,"./controls/task-grid-and-gantt-columns/people-and-tags/GridExample.tsx":So,"./controls/task-grid-and-gantt-columns/people-and-tags/people.ts":fo,"./controls/task-grid-and-gantt-columns/people-and-tags/tasks.ts":vo,"./controls/task-grid-and-gantt-extend/bar-colours/GridExample.tsx":Co,"./controls/task-grid-and-gantt-extend/bar-colours/tasks.ts":To,"./controls/task-grid-and-gantt-extend/bar-menu/GridExample.tsx":xo,"./controls/task-grid-and-gantt-extend/bar-menu/taskMenu.tsx":wo,"./controls/task-grid-and-gantt-extend/bar-menu/tasks.ts":Do,"./controls/task-grid-and-gantt-extend/chart-text/GridExample.tsx":_o,"./controls/task-grid-and-gantt-extend/chart-text/chartText.ts":Ro,"./controls/task-grid-and-gantt-extend/chart-text/tasks.ts":Io,"./controls/task-grid-and-gantt-extend/tooltip/GridExample.tsx":No,"./controls/task-grid-and-gantt-extend/tooltip/TaskCard.tsx":Eo,"./controls/task-grid-and-gantt-extend/tooltip/tasks.ts":Po,"./controls/task-grid-and-gantt-planning/calendar/GridExample.tsx":Lo,"./controls/task-grid-and-gantt-planning/calendar/calendar.ts":Mo,"./controls/task-grid-and-gantt-planning/calendar/tasks.ts":Fo,"./controls/task-grid-and-gantt-planning/dependencies/GridExample.tsx":Ao,"./controls/task-grid-and-gantt-planning/dependencies/dependencies.ts":Oo,"./controls/task-grid-and-gantt-planning/dependencies/scheduling.ts":Go,"./controls/task-grid-and-gantt-planning/dependencies/tasks.ts":Vo,"./controls/task-grid-and-gantt-planning/drawing/GridExample.tsx":Bo,"./controls/task-grid-and-gantt-planning/drawing/tasks.ts":Uo,"./controls/task-grid-and-gantt-planning/project/GridExample.tsx":Ho,"./controls/task-grid-and-gantt-planning/project/project.ts":zo,"./controls/task-grid-and-gantt-planning/project/tasks.ts":Wo,"./controls/task-grid-and-gantt-views/finished/GridExample.tsx":jo,"./controls/task-grid-and-gantt-views/finished/tasks.ts":Ko,"./controls/task-grid-and-gantt-views/templates/GridExample.tsx":Yo,"./controls/task-grid-and-gantt-views/templates/tasks.ts":$o,"./controls/task-grid-and-gantt-views/templates/templates.ts":qo,"./controls/task-grid-and-gantt-views/views/GridExample.tsx":Qo,"./controls/task-grid-and-gantt-views/views/tasks.ts":Xo,"./controls/task-grid-and-gantt/dragging/GridExample.tsx":Jo,"./controls/task-grid-and-gantt/dragging/tasks.ts":Zo,"./controls/task-grid-and-gantt/editing/GridExample.tsx":er,"./controls/task-grid-and-gantt/editing/tasks.ts":tr,"./controls/task-grid-and-gantt/gantt/GridExample.tsx":ar,"./controls/task-grid-and-gantt/gantt/tasks.ts":nr,"./controls/task-grid-and-gantt/tree/GridExample.tsx":or,"./controls/task-grid-and-gantt/tree/tasks.ts":rr,"./customise/a-control-of-your-own/execute/GridExample.tsx":sr,"./customise/a-control-of-your-own/execute/InvoiceRuntime.ts":ir,"./customise/a-control-of-your-own/execute/invoice.ts":lr,"./customise/a-control-of-your-own/fails/GridExample.tsx":dr,"./customise/a-control-of-your-own/fails/ParcelRuntime.ts":cr,"./customise/a-control-of-your-own/fails/tracking.ts":mr,"./customise/a-control-of-your-own/loads/ForecastRuntime.ts":ur,"./customise/a-control-of-your-own/loads/GridExample.tsx":pr,"./customise/a-control-of-your-own/loads/forecast.ts":yr,"./customise/a-control-of-your-own/looks/GridExample.tsx":gr,"./customise/a-control-of-your-own/looks/RoomRuntime.ts":hr,"./customise/a-control-of-your-own/looks/calendar.ts":kr,"./customise/hooks/colour/GridExample.tsx":br,"./customise/hooks/colour/products.ts":Sr,"./customise/hooks/lock/GridExample.tsx":fr,"./customise/hooks/lock/shipments.ts":vr,"./customise/hooks/open/GridExample.tsx":Cr,"./customise/hooks/open/employees.ts":Tr,"./customise/hooks/remove/GridExample.tsx":xr,"./customise/hooks/remove/stores.ts":wr,"./customise/hooks/ribbon/GridExample.tsx":Dr,"./customise/hooks/ribbon/tasks.ts":_r,"./customise/hooks/validate/GridExample.tsx":Rr,"./customise/hooks/validate/invoices.ts":Ir,"./customise/languages/form/GridExample.tsx":Nr,"./customise/languages/form/customer.ts":Er,"./customise/languages/switch/Flag.tsx":Pr,"./customise/languages/switch/GridExample.tsx":Lr,"./customise/languages/switch/LanguagePicker.tsx":Mr,"./customise/languages/switch/languages.ts":Fr,"./customise/languages/switch/orders.ts":Ar,"./customise/languages/wording/GridExample.tsx":Or,"./customise/languages/wording/products.ts":Gr,"./customise/modules/built-in/GridExample.tsx":Vr,"./customise/modules/built-in/orders.ts":Br,"./customise/modules/own/GridExample.tsx":Ur,"./customise/modules/own/finishedRows.ts":Hr,"./customise/modules/own/tickets.ts":zr,"./customise/modules/state/GridExample.tsx":Wr,"./customise/modules/state/budget.tsx":jr,"./customise/modules/state/expenses.ts":Kr,"./customise/slots/parts/GridExample.tsx":Yr,"./customise/slots/parts/deals.ts":$r,"./customise/slots/pins/GridExample.tsx":qr,"./customise/slots/pins/stores.ts":Qr,"./customise/slots/props/GridExample.tsx":Xr,"./customise/slots/remove/GridExample.tsx":Jr,"./customise/slots/remove/employees.ts":Zr,"./customise/slots/tabs/GridExample.tsx":es,"./customise/slots/tabs/shipments.ts":ts,"./customise/slots/wrap/GridExample.tsx":as,"./customise/slots/wrap/projects.ts":ns,"./customise/theming/area/GridExample.tsx":os,"./customise/theming/area/shipments.ts":rs,"./customise/theming/dark/GridExample.tsx":ss,"./customise/theming/dark/invoices.ts":is,"./customise/theming/own-components/GridExample.tsx":ls,"./customise/theming/studio/GridExample.tsx":ds,"./customise/theming/studio/StoreScreen.tsx":cs,"./customise/theming/studio/ThemeGallery.tsx":ms,"./customise/theming/studio/stores.ts":us,"./customise/theming/studio/themes.ts":ps,"./fields/date-and-time/customise/GridExample.tsx":ys,"./fields/date-and-time/date-time/GridExample.tsx":gs,"./fields/date-and-time/date/GridExample.tsx":hs,"./fields/date-and-time/read-only/GridExample.tsx":ks,"./fields/date-and-time/restricted/GridExample.tsx":bs,"./fields/date-and-time/validation/GridExample.tsx":Ss,"./fields/duration/basics/GridExample.tsx":fs,"./fields/duration/basics/agenda.ts":vs,"./fields/duration/customise/GridExample.tsx":Cs,"./fields/duration/presets/GridExample.tsx":Ts,"./fields/duration/read-only/GridExample.tsx":xs,"./fields/duration/unit-words/GridExample.tsx":ws,"./fields/duration/validation/GridExample.tsx":Ds,"./fields/duration/working-days/GridExample.tsx":_s,"./fields/lookup/basics/GridExample.tsx":Rs,"./fields/lookup/basics/customers.ts":Is,"./fields/lookup/customise/GridExample.tsx":Ns,"./fields/lookup/customise/products.ts":Es,"./fields/lookup/multiple/GridExample.tsx":Ps,"./fields/lookup/multiple/people.ts":Ls,"./fields/lookup/navigation/GridExample.tsx":Ms,"./fields/lookup/navigation/SupplierDialog.tsx":Fs,"./fields/lookup/navigation/suppliers.ts":As,"./fields/lookup/read-only/GridExample.tsx":Os,"./fields/lookup/read-only/people.ts":Gs,"./fields/lookup/tables/GridExample.tsx":Vs,"./fields/lookup/tables/customers.ts":Bs,"./fields/lookup/validation/GridExample.tsx":Us,"./fields/lookup/validation/carriers.ts":Hs,"./fields/multi-select-option-set/basics/GridExample.tsx":zs,"./fields/multi-select-option-set/basics/languages.ts":Ws,"./fields/multi-select-option-set/colours/GridExample.tsx":js,"./fields/multi-select-option-set/colours/tags.ts":Ks,"./fields/multi-select-option-set/customise/GridExample.tsx":Ys,"./fields/multi-select-option-set/customise/days.ts":$s,"./fields/multi-select-option-set/read-only/GridExample.tsx":qs,"./fields/multi-select-option-set/read-only/certificates.ts":Qs,"./fields/multi-select-option-set/validation/GridExample.tsx":Xs,"./fields/multi-select-option-set/validation/days.ts":Js,"./fields/number-and-currency/basics/GridExample.tsx":Zs,"./fields/number-and-currency/currency/GridExample.tsx":ei,"./fields/number-and-currency/currency/invoices.ts":ti,"./fields/number-and-currency/customise/GridExample.tsx":ai,"./fields/number-and-currency/read-only/GridExample.tsx":ni,"./fields/number-and-currency/validation/GridExample.tsx":oi,"./fields/number-and-currency/whole-number/GridExample.tsx":ri,"./fields/option-set/basics/GridExample.tsx":si,"./fields/option-set/basics/shipping.ts":ii,"./fields/option-set/colours/GridExample.tsx":li,"./fields/option-set/colours/deals.ts":di,"./fields/option-set/customise/GridExample.tsx":ci,"./fields/option-set/customise/priorities.ts":mi,"./fields/option-set/read-only/GridExample.tsx":ui,"./fields/option-set/read-only/statuses.ts":pi,"./fields/option-set/validation/GridExample.tsx":yi,"./fields/option-set/validation/reasons.ts":gi,"./fields/text/basics/GridExample.tsx":hi,"./fields/text/contact/GridExample.tsx":ki,"./fields/text/customise/GridExample.tsx":bi,"./fields/text/long-text/GridExample.tsx":Si,"./fields/text/read-only/GridExample.tsx":fi,"./fields/text/validation/GridExample.tsx":vi,"./fields/two-options/basics/GridExample.tsx":Ci,"./fields/two-options/colours/GridExample.tsx":Ti,"./fields/two-options/labels/GridExample.tsx":xi,"./fields/two-options/read-only/GridExample.tsx":wi}),Ei=Object.assign({"./customise/languages/switch/order.json":Di,"./customise/theming/studio/order.json":_i}),d="GridExample.tsx",Pi=(e,t)=>{const a=`./${e}/${t}/`,o=Object.keys(l).filter(n=>n.startsWith(a)).map(n=>n.slice(a.length));return(Ei[`${a}order.json`]??[d,...o.filter(n=>n!==d).sort()]).filter(n=>o.includes(n)).map(n=>({name:n,code:l[a+n]}))},m="Overview",Li=e=>e.parent?`${e.group}/${e.parent}/${e.title}`:i[e.title]?`${e.group}/${e.title}/${m}`:`${e.group}/${e.title}`,Mi=e=>!e.parent&&i[e.title]?m:e.title,c=e=>{const t=e.parent??e.title;return[Ri.indexOf(e.group),Ii[e.group].indexOf(t),e.parent?1+(i[t]??[]).indexOf(e.title):0]},Fi=(e,t)=>e.map((a,o)=>a-t[o]).find(a=>a!==0)??0,u=Object.entries(Ni).map(([e,t])=>{const a=e.slice(2,-9),o=Li(t);return{...t,folder:a,path:o,id:p(o,Mi(t)),sections:t.sections.map(s=>({...s,files:Pi(a,s.example)}))}}).sort((e,t)=>Fi(c(e),c(t))),Oi=e=>u.filter(t=>t.group===e.group&&t.parent===e.title),Gi=e=>{const t=u.find(a=>a.folder===e);if(!t)throw new Error(`There is no guide in src/guides/${e}.`);return t};export{u as G,Oi as a,Gi as g};
