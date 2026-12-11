import{t as k}from"./PageHeader-DiVyPK82.js";import{R as m,j as n,m as E}from"./main.esm-ttAXALcP.js";import{R as N}from"./index.esm-BHtR6YRZ.js";import{m as T}from"./metadata-CAOWr1zb.js";import{u as L,D as F,T as _}from"./useTheme-DuvqRX2x.js";import{D as h}from"./Grid-BvZxkdVF.js";import{c as x,F as P,h as R,i as b,d as I,S as A,e as O,f as V,g as G}from"./createMemoryRecord-CEFCplBW.js";import{h as U}from"./RuntimeHost-BNM_BiQE.js";import{P as W}from"./createRowSelectionModule-CWA467yz.js";import{b as H}from"./Panel-yB5IZdOJ.js";const j=[{title:"Editing",features:[{key:"editing",label:"Editing",hint:"Double-click a Value or a Close date to change it, or change Recurring right in its cell. Without Auto-save, changes are kept but not saved."},{key:"autoSave",label:"Auto-save",hint:"Turn on Editing too, then change a value: the row saves as soon as the cell takes it. The CRM refuses a discount over 20%, and the red icon at the start of the row says why."}]},{title:"Selection",features:[{key:"rowSelection",label:"Rows",hint:"Tick deals to select them.",options:[{key:"multiple",label:"Multiple"},{key:"single",label:"Single"}]},{key:"cellSelection",isEnterprise:!0,label:"Cell ranges",hint:"Drag across a block of cells to highlight it, as in a spreadsheet."},{key:"clipboard",isEnterprise:!0,label:"Copy",hint:"Press Ctrl+C on a cell, or on a highlighted range with Cell ranges on, and paste it into a spreadsheet. With Editing on, Ctrl+V pastes back into the grid."}]},{title:"Shaping the data",features:[{key:"sorting",label:"Sorting",hint:"Click a column's header to open its menu, and sort by it."},{key:"filtering",label:"Filtering",hint:"Open the Stage menu, pick Filter By and keep only the deals in negotiation."},{key:"grouping",isEnterprise:!0,label:"Grouping",hint:"Open a column's menu and pick Group to group the deals by it."},{key:"aggregation",label:"Totals",hint:"Open a number column's menu and pick a total; it shows under the rows and in every group row."}]},{title:"Look",isCore:!0,features:[{key:"optionSetColors",label:"Option set colours",hint:"Stage and Recurring are drawn as tags in their own colours."},{key:"zebra",label:"Zebra rows",hint:"Every other row is shaded, except while the deals are grouped."},{key:"compactRows",label:"Compact rows",hint:"Rows are 28 pixels tall, a little roomier than in Excel."}]},{title:"This app's modules",features:[{key:"statusIcons",label:"Status icons",hint:"A warning icon before overdue close dates and a clock before those due this week."},{key:"colourRules",label:"Colour rules",hint:"Close dates turn red when overdue and amber when due this week; the bigger the deal, the greener its Value."},{key:"headerExtras",label:"Header legend",hint:"An info icon in the Close date header says what its colours mean."},{key:"overdueActions",label:"Push back overdue deals",hint:"Hover an overdue deal: Push a week and Push a month move its close date. Turn on Editing and Auto-save to save it."},{key:"quickViews",label:"Quick views",hint:"Open the Close date or the Value menu for ready-made filters such as Overdue."},{key:"dealForm",label:"Deal form",hint:"Click a deal's name to open it in a form in a side panel."},{key:"groupByStage",label:"Group by stage",hint:"The deals open grouped by stage, with each stage's total value and average probability. Turn on Grouping and Totals too."},{key:"rowActions",label:"Win and lose commands",hint:"Hover a deal for Mark as won and Mark as lost at the end of its row; on a selected deal they close every selected one."},{key:"closedDealColours",label:"Outcome colours",hint:"Won deals turn green and lost ones red."},{key:"lockClosedDeals",label:"Lock closed deals",hint:"Won and lost deals cannot be edited. Turn on Editing too."}]}],B=[{key:"glance",label:"At a glance",iconName:"Lightbulb",description:"Icons, colours and hints on the deals that need attention.",features:["editing","autoSave","rowSelection","cellSelection","clipboard","sorting","filtering","grouping","aggregation","optionSetColors","zebra","statusIcons","colourRules","headerExtras","overdueActions","quickViews","dealForm"]},{key:"list",label:"Read-only list",iconName:"BulletedList",description:"A list to browse: sort and filter it, with option sets in colour.",features:["sorting","filtering","optionSetColors","zebra"]},{key:"sheet",label:"Spreadsheet",iconName:"Table",description:"Edit in place, highlight ranges and copy them out.",features:["editing","cellSelection","clipboard","sorting","compactRows"]},{key:"review",label:"Pipeline review",iconName:"Financial",description:"The deals grouped by stage, with totals per stage.",features:["rowSelection","sorting","filtering","grouping","aggregation","groupByStage","optionSetColors"]},{key:"closing",label:"Closing deals",iconName:"Trophy2",description:"Mark deals won or lost from their row: they turn green or red and lock. Select a few to close them at once.",features:["editing","autoSave","rowSelection","sorting","optionSetColors","rowActions","closedDealColours","lockClosedDeals"]}],Y={editing:!0,autoSave:!0,rowSelection:"multiple",cellSelection:!0,clipboard:!0,sorting:!0,filtering:!0,grouping:!0,aggregation:!0,optionSetColors:!0,zebra:!0,compactRows:!1,statusIcons:!0,colourRules:!0,headerExtras:!0,overdueActions:!0,quickViews:!0,dealForm:!0,groupByStage:!1,rowActions:!1,closedDealColours:!1,lockClosedDeals:!1},S={groups:j,presets:B,values:Y},K=`import { Form, useField } from '@talxis/base-controls'
import { Persona, PersonaSize, Stack } from '@fluentui/react'

//the account's name and industry beside the form's own Save
export const AccountRibbon = (props: React.ComponentProps<typeof Form.Ui.Ribbon.CommandBar>) => {
    const name = useField('name')
    const industry = useField('industrycode')

    return <Stack horizontal verticalAlign='center' tokens={{ childrenGap: 12, padding: '4px 0 8px' }}>
        <Persona text={name?.getFormattedValue() || 'Unnamed account'} secondaryText={industry?.getFormattedValue() ?? ''} size={PersonaSize.size56} />
        <Stack.Item grow>
            <Form.Ui.Ribbon.CommandBar {...props} />
        </Stack.Item>
    </Stack>
}
`,z=`import React from 'react'
import { Form } from '@talxis/base-controls'
import { account } from './account'
import { AccountRibbon } from './AccountRibbon'

//a section puts all its cells in one row unless told otherwise
const STACKED = { lg: 1 }

const MESSAGES = [{ text: 'Key account: the contract renews on 31 March.', level: 'INFO' as const }]

const validatePhone = (phone: string | null) => phone && !phone.startsWith('+')
    ? { error: true, errorMessage: 'Start with the country code, such as +420.' }
    : null

//waits like a server, so the skeleton shows
const loadAccount = async () => {
    await new Promise(resolve => setTimeout(resolve, 600))
    return { record: account }
}

export const GridExample = () => {
    //your state holds the open tab and the phone check
    const [tab, setTab] = React.useState('general')
    const [phoneValidation, setPhoneValidation] = React.useState(validatePhone(account.getValue('telephone1')))

    const onFieldValueChanged = (name: string, value: string | null) => {
        if (name === 'telephone1') {
            setPhoneValidation(validatePhone(value))
        }
    }

    return <Form.Root onLoad={loadAccount} onFieldValueChanged={onFieldValueChanged}>
        <Form.Ribbon components={{ onRender: props => <AccountRibbon {...props} /> }} />
        {/* your messages, then what stopped the last save */}
        <Form.Notifications messages={MESSAGES} />
        <Form.Tabs expandedTab={tab} onTabChange={setTab}>
            <Form.Tab id='general' label='General'>
                <Form.Column>
                    <Form.Section label='Contact' layout={STACKED}>
                        {/* binds to the column of that name */}
                        <Form.Field name='name'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='accountnumber'><Form.Cell><Form.Control disabled /></Form.Cell></Form.Field>
                        <Form.Field name='telephone1' validation={phoneValidation}><Form.Cell id='telephone1'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='emailaddress1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='websiteurl'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                    <Form.Section label='Address' layout={STACKED}>
                        <Form.Field name='address1_line1'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_city'><Form.Cell id='address1_city'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_postalcode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='address1_country'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
                <Form.Column>
                    <Form.Section label='Company' layout={STACKED}>
                        <Form.Field name='industrycode'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='relationship'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='numberofemployees'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='revenue'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='customersince'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                    <Form.Section label='Credit' layout={STACKED}>
                        <Form.Field name='creditlimit'><Form.Cell id='creditlimit'><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='paymentterms'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
            <Form.Tab id='preferences' label='Preferences'>
                <Form.Column>
                    <Form.Section label='Contact preferences' layout={STACKED}>
                        {/* 3 is Recommended: a blue mark that never stops a save */}
                        <Form.Field name='preferredcontactmethod' requiredLevel={3}><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        <Form.Field name='donotbulkemail'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                    <Form.Section label='About' layout={STACKED}>
                        <Form.Field name='description'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                    </Form.Section>
                </Form.Column>
            </Form.Tab>
        </Form.Tabs>
    </Form.Root>
}
`,q=`import { createMemoryRecord } from '@talxis/base-controls'
import { DataTypes } from '@talxis/base-controls/data'
import type { IRecord } from '@talxis/base-controls/data'

export const CREDIT_LIMIT_WITHOUT_APPROVAL = 50000

const INDUSTRIES = [
    { Value: 1, Label: 'Consulting', Color: '#0078d4' },
    { Value: 2, Label: 'Manufacturing', Color: '#8764b8' },
    { Value: 3, Label: 'Retail', Color: '#038387' },
    { Value: 4, Label: 'Logistics', Color: '#ca5010' },
]

const RELATIONSHIPS = [
    { Value: 1, Label: 'Customer', Color: '#107c10' },
    { Value: 2, Label: 'Partner', Color: '#0078d4' },
    { Value: 3, Label: 'Prospect', Color: '#c19c00' },
]

const PAYMENT_TERMS = [
    { Value: 1, Label: 'Net 15', Color: '#107c10' },
    { Value: 2, Label: 'Net 30', Color: '#0078d4' },
    { Value: 3, Label: 'Net 60', Color: '#ca5010' },
]

const CONTACT_METHODS = [
    { Value: 1, Label: 'Any', Color: '#605e5c' },
    { Value: 2, Label: 'Email', Color: '#0078d4' },
    { Value: 3, Label: 'Phone', Color: '#038387' },
]

const YES_NO = [
    { Value: 0, Label: 'No', Color: '#605e5c' },
    { Value: 1, Label: 'Yes', Color: '#d13438' },
]

//stands in for your API
const save = async (record: IRecord) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    const fields = record.getFields().filter(field => field.isDirty()).map(field => field.getColumn().name)
    if (Number(record.getValue('creditlimit')) > CREDIT_LIMIT_WITHOUT_APPROVAL) {
        return { recordId: record.getRecordId(), success: false, fields, errors: [{ fieldName: 'creditlimit', message: 'Over 50,000 needs approval from finance.' }] }
    }
    return { recordId: record.getRecordId(), success: true, fields }
}

//one account held in memory
export const account = createMemoryRecord({
    columns: [
        //RequiredLevel 2 makes the column required wherever it is edited
        { name: 'name', displayName: 'Account name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'accountnumber', displayName: 'Account no.', dataType: DataTypes.SingleLineText },
        { name: 'telephone1', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'emailaddress1', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'websiteurl', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'address1_line1', displayName: 'Street', dataType: DataTypes.SingleLineText },
        { name: 'address1_city', displayName: 'City', dataType: DataTypes.SingleLineText },
        { name: 'address1_postalcode', displayName: 'Postal code', dataType: DataTypes.SingleLineText, metadata: { MaxLength: 10 } },
        { name: 'address1_country', displayName: 'Country', dataType: DataTypes.SingleLineText },
        { name: 'industrycode', displayName: 'Industry', dataType: DataTypes.OptionSet, metadata: { OptionSet: INDUSTRIES } },
        { name: 'relationship', displayName: 'Relationship', dataType: DataTypes.OptionSet, metadata: { OptionSet: RELATIONSHIPS } },
        { name: 'numberofemployees', displayName: 'Employees', dataType: DataTypes.WholeNone, metadata: { MinValue: 0 } },
        { name: 'revenue', displayName: 'Annual revenue', dataType: DataTypes.Currency },
        { name: 'customersince', displayName: 'Customer since', dataType: DataTypes.DateAndTimeDateOnly },
        { name: 'creditlimit', displayName: 'Credit limit', dataType: DataTypes.Currency, metadata: { MinValue: 0 } },
        { name: 'paymentterms', displayName: 'Payment terms', dataType: DataTypes.OptionSet, metadata: { OptionSet: PAYMENT_TERMS } },
        { name: 'preferredcontactmethod', displayName: 'Contact by', dataType: DataTypes.OptionSet, metadata: { OptionSet: CONTACT_METHODS } },
        { name: 'donotbulkemail', displayName: 'No marketing email', dataType: DataTypes.TwoOptions, metadata: { OptionSet: YES_NO } },
        { name: 'description', displayName: 'Description', dataType: DataTypes.Multiple },
    ],
    data: {
        accountid: '3f2b8c1e-5d4a-4e7b-9c61-2a8f0d7e4b15',
        name: 'Contoso Ltd.',
        accountnumber: 'ACC-01042',
        telephone1: '+420 222 512 300',
        emailaddress1: 'office@contoso.example',
        websiteurl: 'https://contoso.example',
        address1_line1: 'Na Příkopě 15',
        address1_city: 'Prague',
        address1_postalcode: '110 00',
        address1_country: 'Czechia',
        industrycode: 2,
        relationship: 1,
        numberofemployees: 240,
        revenue: 12400000,
        customersince: '2019-04-01',
        creditlimit: 40000,
        paymentterms: 2,
        preferredcontactmethod: 2,
        donotbulkemail: false,
        description: 'Makes office furniture and sells it through regional dealers in Central Europe.',
    },
    metadata: { PrimaryIdAttribute: 'accountid', PrimaryNameAttribute: 'name' },
    save,
})
`,Q=`import { Checklist, DatasetControl, IChecklistFieldMapping, IGrid, sortChecklistProvider } from '@talxis/base-controls'
import dayjs from 'dayjs'
import { createItemsProvider } from './items'

const FIELD_MAPPING: IChecklistFieldMapping = {
    name: 'name',
    stackRank: 'stackrank',
    completed: 'completed',
}

const tintOverdueDates = (grid: IGrid) => {
    grid.cells.hooks.theme.add((builder, { record, columnName }) => {
        const isCompleted = grid.modules.find('checklist')?.isCompleted(record)
        if (columnName === 'duedate' && !isCompleted && dayjs(record.getValue('duedate')).isBefore(dayjs(), 'day')) {
            builder.tint('#d13438')
        }
    })
}

export const GridExample = () => <DatasetControl.Root onLoad={async () => ({ provider: sortChecklistProvider(createItemsProvider(), FIELD_MAPPING) })}>
    <DatasetControl.Body>
        <Checklist.Root fieldMapping={FIELD_MAPPING} onSetup={tintOverdueDates} />
    </DatasetControl.Body>
</DatasetControl.Root>
`,$=`import dayjs from 'dayjs'
import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'

const PRIORITIES = [
    { Value: 0, Label: 'Low', Color: '#69797e' },
    { Value: 1, Label: 'Normal', Color: '#0f6cbd' },
    { Value: 2, Label: 'High', Color: '#a4262c' },
]

const COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Item', dataType: DataTypes.SingleLineText, visualSizeFactor: 300, metadata: { RequiredLevel: 2 } },
    { name: 'completed', displayName: 'Done', dataType: DataTypes.TwoOptions },
    { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText },
    { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, visualSizeFactor: 110, metadata: { OptionSet: PRIORITIES } },
    { name: 'owner', displayName: 'Owner', dataType: DataTypes.SingleLineText, visualSizeFactor: 150 },
    { name: 'duedate', displayName: 'Due', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 130 },
    //in minutes, shown as hours and days
    { name: 'estimate', displayName: 'Estimate', dataType: DataTypes.WholeDuration, visualSizeFactor: 120 },
]

const inDays = (days: number) => dayjs().startOf('day').add(days, 'day').format('YYYY-MM-DD')

//out of rank order, so the checklist's ordering shows
const ITEMS = [
    { itemid: 'item-3', name: 'Ship the first version', completed: false, priority: 2, owner: 'Chloé Martin', duedate: inDays(-1), estimate: 960, stackrank: '0|300000:' },
    { itemid: 'item-1', name: 'Sketch the layout', completed: true, priority: 1, owner: 'Anna Novak', duedate: inDays(-12), estimate: 360, stackrank: '0|100000:' },
    { itemid: 'item-6', name: 'Announce the launch', completed: false, priority: 1, owner: 'Anna Novak', duedate: inDays(7), estimate: 240, stackrank: '0|600000:' },
    { itemid: 'item-4', name: 'Write the release notes', completed: false, priority: 1, owner: '', duedate: inDays(2), estimate: 300, stackrank: '0|400000:' },
    { itemid: 'item-2', name: 'Wire up the data', completed: true, priority: 2, owner: 'Ben Carter', duedate: inDays(-5), estimate: 720, stackrank: '0|200000:' },
    { itemid: 'item-5', name: 'Record the demo video', completed: false, priority: 0, owner: '', duedate: inDays(5), estimate: 480, stackrank: '0|500000:' },
]

//each load's provider writes saved changes back into these rows
export const createItemsProvider = () => new MemoryDataProvider({
    dataSource: ITEMS,
    metadata: { PrimaryIdAttribute: 'itemid', PrimaryNameAttribute: 'name', LogicalName: 'launchitem' },
    columns: COLUMNS,
})
`,J=`import { createFilteringModule, createMemoryDependenciesModule, createMemoryLookupManyModule, createMemoryTaskChecklistModule, createRowSelectionModule, createTaskDraggingModule, createTaskEditingModule, DatasetControl, IDatasetControlView, IDatasetControlViewDefinition, ILookupManyColumn, IMemoryLookupManyValues, ITaskGridLoadResult, ITaskRuntime, ITaskViewData, MemoryTable, MemoryTaskStore, TASK_CHECKLIST_COLUMN_NAME, TaskGrid, createBarDraggingModule, createLibraryModule, createLinksModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, createTaskDrawingModule, createTaskSelectionModule, createTaskTooltipModule, TaskGantt } from '@talxis/base-controls'
import { OFFICE_COLUMNS, OFFICE_METADATA, OFFICE_TASKS } from './office'
import { ASSIGNMENTS, PEOPLE, PERSON_COLUMNS, PERSON_METADATA } from './people'
import { TAG_COLUMNS, TAG_METADATA, TAGS, TASK_TAGS } from './tags'
import { CHECKLISTS } from './checklists'
import { DEPENDENCIES } from './dependencies'
import { HOLIDAYS, MILESTONES } from './calendar'

//tables outside the component keep their edits across mounts
const tasks = new MemoryTable({ idKey: 'taskid', rows: OFFICE_TASKS })
const picks = new MemoryTable<IMemoryLookupManyValues>({
    idKey: 'taskId',
    rows: OFFICE_TASKS.map(task => ({ taskId: task.taskid, values: { assignedto: ASSIGNMENTS[task.taskid] ?? [], tags: TASK_TAGS[task.taskid] ?? [] } })),
})
const checklists = new MemoryTable({ idKey: 'id', rows: CHECKLISTS })
const dependencies = new MemoryTable({ idKey: 'id', rows: DEPENDENCIES })
const milestones = new MemoryTable({ idKey: 'id', rows: MILESTONES })
const holidays = new MemoryTable({ idKey: 'id', rows: HOLIDAYS })

const sources = {
    person: { records: new MemoryTable({ idKey: 'personid', rows: PEOPLE }), metadata: PERSON_METADATA, columns: PERSON_COLUMNS },
    tag: { records: new MemoryTable({ idKey: 'tagid', rows: TAGS }), metadata: TAG_METADATA, columns: TAG_COLUMNS },
}

const lookupManyColumns: { [columnName: string]: ILookupManyColumn } = {
    assignedto: { displayName: 'People', entityName: 'person', appearance: { type: 'people' } },
    tags: { displayName: 'Tags', entityName: 'tag', appearance: { type: 'colorful' } },
}

const fieldMapping = { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'due', percentComplete: 'done' }

const views: IDatasetControlView[] = [
    { id: 'plan', name: 'Whole plan' },
    { id: 'list', name: 'Every task' },
]

const viewDefinitions: Record<string, () => IDatasetControlViewDefinition<ITaskViewData>> = {
    plan: () => ({ columns: [
        { name: 'subject', visualSizeFactor: 250 },
        { name: 'assignedto', visualSizeFactor: 84 },
        { name: 'tags', visualSizeFactor: 116 },
        //the tooltip's status pill reads this column
        { name: 'status', isHidden: true },
    ] }),
    list: () => ({
        columns: [{ name: 'subject', visualSizeFactor: 220 }, { name: 'status', visualSizeFactor: 120 }, { name: TASK_CHECKLIST_COLUMN_NAME, visualSizeFactor: 100 }],
        data: { isFlatList: true },
    }),
}

const loadTasks = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
    store: new MemoryTaskStore({ taskRuntime, tasks, metadata: OFFICE_METADATA, columns: OFFICE_COLUMNS }),
    fieldMapping,
    getViews: async () => views,
    getView: async viewId => viewDefinitions[viewId](),
})

const taskModules = [
    createTaskDraggingModule(),
    createMemoryLookupManyModule({ sources, columns: lookupManyColumns, values: picks }),
    createMemoryTaskChecklistModule({ items: checklists }),
    createMemoryDependenciesModule({ dependencies }),
]

const gridModules = [createTaskEditingModule(), createRowSelectionModule({ mode: 'multiple' }), createFilteringModule()]

const ganttModules = [
    createLibraryModule(),
    createBarDraggingModule(),
    createTaskDrawingModule(),
    createTaskSelectionModule(),
    createLinksModule(),
    createMemoryMarkersModule({ markers: milestones }),
    createMemoryNonWorkingDaysModule({ nonWorkingDays: holidays }),
    createTaskTooltipModule({ statusColumnName: 'status' }),
]

export const GridExample = () => <TaskGrid.DatasetControl onLoad={loadTasks} modules={taskModules} enableCreation enableEditing enableDeletion stateKey='officeMovePlan' height='640px'>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
            <TaskGantt.ZoomSlider />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <TaskGrid.DatasetControl.Ribbon />
            <DatasetControl.QuickFind />
            <TaskGrid.DatasetControl.Settings />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        <TaskGantt.Split defaultGanttSize={70}>
            <TaskGrid.Root defaultExpandedLevel={1} modules={gridModules} />
            <TaskGantt.Root modules={ganttModules} />
        </TaskGantt.Split>
    </DatasetControl.Body>
</TaskGrid.DatasetControl>
`,X=`import type { IMemoryMarker, IMemoryNonWorkingDay } from '@talxis/base-controls'
import dayjs from 'dayjs'

//today falls in week 4 of the plan
const WEEK_0 = dayjs().startOf('week').add(1, 'day').subtract(4, 'week')
const onWeekday = (weekday: number) => (week: number) => WEEK_0.add(week, 'week').add(weekday, 'day').format('YYYY-MM-DD')

export const monday = onWeekday(0)
export const tuesday = onWeekday(1)
export const wednesday = onWeekday(2)
export const thursday = onWeekday(3)
export const friday = onWeekday(4)

const everyYear = (id: string, date: string, description: string, endDate?: string): IMemoryNonWorkingDay => ({ id, date, endDate, description, recurrence: 'FREQ=YEARLY' })

//the Czech public holidays that fall on the same date every year
export const HOLIDAYS: IMemoryNonWorkingDay[] = [
    everyYear('newyear', '2020-01-01', 'New Year\\'s Day'),
    everyYear('labour', '2020-05-01', 'Labour Day'),
    everyYear('liberation', '2020-05-08', 'Liberation Day'),
    everyYear('cyrilmethodius', '2020-07-05', 'Saints Cyril and Methodius Day'),
    everyYear('janhus', '2020-07-06', 'Jan Hus Day'),
    everyYear('statehood', '2020-09-28', 'Statehood Day'),
    everyYear('independence', '2020-10-28', 'Independence Day'),
    everyYear('freedom', '2020-11-17', 'Freedom and Democracy Day'),
    everyYear('christmas', '2020-12-24', 'Christmas', '2020-12-26'),
]

export const MILESTONES: IMemoryMarker[] = [
    { id: 'moveinday', text: 'Move-in day', date: monday(11) },
]
`,Z=`import type { IMemoryTaskChecklistItem } from '@talxis/base-controls'

export const CHECKLISTS: IMemoryTaskChecklistItem[] = [
    { id: 'rent', taskId: 'lease', name: 'Agree the rent', isCompleted: true },
    { id: 'lawyer', taskId: 'lease', name: 'Have the lawyer read the contract', isCompleted: true },
    { id: 'sign', taskId: 'lease', name: 'Sign and send the lease back', isCompleted: true },
    { id: 'survey', taskId: 'network', name: 'Survey the cabling', isCompleted: true },
    { id: 'switches', taskId: 'network', name: 'Fit the switches and access points', isCompleted: false },
    { id: 'wifi', taskId: 'network', name: 'Test the Wi-Fi on every floor', isCompleted: false },
    { id: 'printers', taskId: 'network', name: 'Connect the printers', isCompleted: false },
    { id: 'keys', taskId: 'movein', name: 'Hand out the keys', isCompleted: false },
    { id: 'boxes', taskId: 'movein', name: 'Unpack the boxes', isCompleted: false },
    { id: 'laptops', taskId: 'movein', name: 'Check every laptop and phone works', isCompleted: false },
]
`,ee=`import type { ITaskDependency } from '@talxis/base-controls'

export const DEPENDENCIES: ITaskDependency[] = [
    { id: 'desks-network', predecessorTaskId: 'desks', successorTaskId: 'network', type: 'finishToStart' },
    { id: 'network-movein', predecessorTaskId: 'network', successorTaskId: 'movein', type: 'finishToStart' },
    { id: 'movers-movein', predecessorTaskId: 'movers', successorTaskId: 'movein', type: 'finishToStart' },
    { id: 'invites-catering', predecessorTaskId: 'invites', successorTaskId: 'catering', type: 'finishToStart' },
    { id: 'catering-opening', predecessorTaskId: 'catering', successorTaskId: 'opening', type: 'finishToStart' },
    { id: 'opening-thanks', predecessorTaskId: 'opening', successorTaskId: 'thanks', type: 'finishToStart' },
]
`,te=`import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'
import { friday, monday, thursday, tuesday, wednesday } from './calendar'

//a lookup holds an array with one reference
const parentOf = (taskid: string, name: string) => [{ id: { guid: taskid }, etn: 'officetask', name }]
const MOVE = parentOf('move', 'Move to the new office')
const FIT_OUT = parentOf('fitout', 'Fit out the space')
const PARTY = parentOf('party', 'Plan the opening party')

const STATUS = { notStarted: 1, inProgress: 2, waiting: 3, done: 4 }
const PRIORITY = { low: 0, normal: 1, high: 2 }

//statecode 1 closes a finished task
export const OFFICE_TASKS: IRawRecord[] = [
    { taskid: 'move', subject: 'Move to the new office', parentid: null, stackrank: '0|100000:', statecode: 0, owner: 'Jana', status: STATUS.inProgress, priority: PRIORITY.high, effort: 90, start: monday(0), due: friday(11), done: 35 },
    { taskid: 'lease', subject: 'Sign the lease', parentid: MOVE, stackrank: '0|100000:', statecode: 1, owner: 'Jana', status: STATUS.done, priority: PRIORITY.high, effort: 6, start: monday(0), due: friday(1), done: 100 },
    { taskid: 'fitout', subject: 'Fit out the space', parentid: MOVE, stackrank: '0|200000:', statecode: 0, owner: 'Tomáš', status: STATUS.inProgress, priority: PRIORITY.normal, effort: 64, start: monday(2), due: friday(7), done: 45 },
    { taskid: 'desks', subject: 'Order desks and chairs', parentid: FIT_OUT, stackrank: '0|100000:', statecode: 1, owner: 'Petra', status: STATUS.done, priority: PRIORITY.normal, effort: 8, start: monday(2), due: friday(3), done: 100 },
    { taskid: 'network', subject: 'Install the network', parentid: FIT_OUT, stackrank: '0|200000:', statecode: 0, owner: 'Martin', status: STATUS.inProgress, priority: PRIORITY.high, effort: 24, start: monday(4), due: friday(6), done: 25 },
    { taskid: 'paint', subject: 'Paint the walls', parentid: FIT_OUT, stackrank: '0|300000:', statecode: 0, owner: 'Tomáš', status: STATUS.notStarted, priority: PRIORITY.low, effort: 32, start: monday(5), due: friday(7), done: 0 },
    { taskid: 'movers', subject: 'Book the movers', parentid: MOVE, stackrank: '0|300000:', statecode: 0, owner: 'Tomáš', status: STATUS.waiting, priority: PRIORITY.normal, effort: 4, start: monday(8), due: friday(8), done: 0 },
    { taskid: 'movein', subject: 'Move in', parentid: MOVE, stackrank: '0|400000:', statecode: 0, owner: 'Jana', status: STATUS.notStarted, priority: PRIORITY.high, effort: 16, start: monday(11), due: friday(11), done: 0 },
    { taskid: 'party', subject: 'Plan the opening party', parentid: null, stackrank: '0|200000:', statecode: 0, owner: 'Lucie', status: STATUS.notStarted, priority: PRIORITY.normal, effort: 9, start: wednesday(12), due: tuesday(14), done: 0 },
    { taskid: 'invites', subject: 'Send the invitations', parentid: PARTY, stackrank: '0|100000:', statecode: 0, owner: 'Lucie', status: STATUS.notStarted, priority: PRIORITY.normal, effort: 3, start: wednesday(12), due: friday(12), done: 0 },
    { taskid: 'catering', subject: 'Order the catering', parentid: PARTY, stackrank: '0|200000:', statecode: 0, owner: 'Lucie', status: STATUS.notStarted, priority: PRIORITY.low, effort: 4, start: monday(13), due: thursday(13), done: 0 },
    //a due date without a start draws a milestone
    { taskid: 'opening', subject: 'Opening party', parentid: PARTY, stackrank: '0|300000:', statecode: 0, owner: 'Lucie', status: STATUS.notStarted, priority: PRIORITY.high, effort: 0, start: null, due: friday(13), done: 0 },
    { taskid: 'thanks', subject: 'Thank the guests', parentid: PARTY, stackrank: '0|400000:', statecode: 0, owner: 'Lucie', status: STATUS.notStarted, priority: PRIORITY.low, effort: 2, start: monday(14), due: tuesday(14), done: 0 },
]

//hidden columns are there to add with Edit columns
export const OFFICE_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: 'SingleLine.Text', isPrimary: true, visualSizeFactor: 280 },
    { name: 'owner', displayName: 'Owner', dataType: 'SingleLine.Text', visualSizeFactor: 110 },
    {
        name: 'status', displayName: 'Status', dataType: 'OptionSet', visualSizeFactor: 130,
        metadata: { OptionSet: [
            { Value: STATUS.notStarted, Label: 'Not started', Color: '#8a8886' },
            { Value: STATUS.inProgress, Label: 'In progress', Color: '#0078d4' },
            { Value: STATUS.waiting, Label: 'Waiting', Color: '#c19c00' },
            { Value: STATUS.done, Label: 'Done', Color: '#107c10' },
        ] },
    },
    { name: 'start', displayName: 'Start', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'due', displayName: 'Due', dataType: 'DateAndTime.DateOnly', visualSizeFactor: 120 },
    { name: 'done', displayName: '% done', dataType: 'Whole.None', visualSizeFactor: 140 },
    {
        name: 'priority', displayName: 'Priority', dataType: 'OptionSet', visualSizeFactor: 110, isHidden: true,
        metadata: { OptionSet: [
            { Value: PRIORITY.low, Label: 'Low', Color: '#69797e' },
            { Value: PRIORITY.normal, Label: 'Normal', Color: '#0078d4' },
            { Value: PRIORITY.high, Label: 'High', Color: '#d13438' },
        ] },
    },
    { name: 'effort', displayName: 'Effort (h)', dataType: 'Decimal', visualSizeFactor: 110, isHidden: true },
    { name: 'taskid', displayName: 'ID', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: 'Lookup.Simple', isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: 'SingleLine.Text', isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: 'Whole.None', isHidden: true },
]

export const OFFICE_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'taskid', LogicalName: 'officetask' }
`,ae=`import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

export const PERSON_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name'] }

export const PERSON_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'initials', displayName: 'Initials', dataType: 'SingleLine.Text' },
]

export const PEOPLE: IRawRecord[] = [
    { personid: 'jana', name: 'Jana Nováková', initials: 'JN' },
    { personid: 'tomas', name: 'Tomáš Dvořák', initials: 'TD' },
    { personid: 'petra', name: 'Petra Svobodová', initials: 'PS' },
    { personid: 'martin', name: 'Martin Černý', initials: 'MČ' },
    { personid: 'lucie', name: 'Lucie Králová', initials: 'LK' },
]

//a reference carries its record as data
const people = (...personIds: string[]) => personIds.map(personId => {
    const person = PEOPLE.find(row => row.personid === personId)!
    return { id: { guid: personId }, etn: 'person', name: person.name, data: person }
})

//who works on each task, by task id
export const ASSIGNMENTS: { [taskId: string]: ComponentFramework.EntityReference[] } = {
    move: people('jana'),
    lease: people('jana'),
    fitout: people('tomas'),
    desks: people('petra'),
    network: people('martin'),
    paint: people('tomas'),
    movers: people('tomas'),
    movein: people('jana', 'tomas'),
    party: people('lucie'),
    invites: people('lucie'),
    catering: people('lucie', 'petra'),
    opening: people('jana', 'tomas', 'petra', 'martin', 'lucie'),
    thanks: people('lucie'),
}
`,ne=`import type { IColumn, IMemoryProviderEntityMetadata, IRawRecord } from '@talxis/base-controls/data'

export const TAG_METADATA: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: 'tagid', PrimaryNameAttribute: 'name', LogicalName: 'tag', QuickFindColumns: ['name'] }

export const TAG_COLUMNS: IColumn[] = [
    { name: 'name', displayName: 'Name', dataType: 'SingleLine.Text', isPrimary: true },
    { name: 'color', displayName: 'Colour', dataType: 'SingleLine.Text' },
]

export const TAGS: IRawRecord[] = [
    { tagid: 'facilities', name: 'Facilities', color: '#ca5010' },
    { tagid: 'it', name: 'IT', color: '#0078d4' },
    { tagid: 'legal', name: 'Legal', color: '#8764b8' },
    { tagid: 'event', name: 'Event', color: '#107c10' },
]

//a colourful pill takes its colour from the record's color
const tags = (...tagIds: string[]) => tagIds.map(tagId => {
    const tag = TAGS.find(row => row.tagid === tagId)!
    return { id: { guid: tagId }, etn: 'tag', name: tag.name, data: tag }
})

//the kinds of work of each task, by task id
export const TASK_TAGS: { [taskId: string]: ComponentFramework.EntityReference[] } = {
    move: tags('facilities'),
    lease: tags('legal'),
    fitout: tags('facilities'),
    desks: tags('facilities'),
    network: tags('it'),
    paint: tags('facilities'),
    movers: tags('facilities'),
    movein: tags('facilities', 'it'),
    party: tags('event'),
    invites: tags('event'),
    catering: tags('event'),
    opening: tags('event'),
    thanks: tags('event'),
}
`,oe=`import React from 'react'
import { Grid, DatasetControl } from '@talxis/base-controls'
import { dealColumns, deals, DealsProvider, metadata } from './deals'
import { FeatureFrame, IFeatureSwitches, useFeatures } from './features'
import './types'

interface IGridExampleProps {
    /** What the Features panel and its presets have switched on. */
    features: IFeatureSwitches
}

export const GridExample = (props: IGridExampleProps) => {
    //kept across feature changes so grouping and selection stay
    const provider = React.useMemo(() => new DealsProvider({ dataSource: deals, metadata, columns: dealColumns }), [])
    const { modules, frame, ...featureProps } = useFeatures(provider, props.features)

    return <FeatureFrame {...frame}>
        <DatasetControl.Root onLoad={async () => ({ provider })} height='520px'>
            <DatasetControl.Body>
                <Grid.ClientSide
                    //modules are read at mount
                    key={JSON.stringify(props.features)} modules={modules}
                    {...featureProps} />
            </DatasetControl.Body>
        </DatasetControl.Root>
    </FeatureFrame>
}
`,re=`import dayjs from 'dayjs'
import { Form, IGrid, IGridModule, ITintStrength } from '@talxis/base-controls'
import { IRecord, Operators, Type } from '@talxis/base-controls/data'
import { Icon, Panel, PanelType } from '@fluentui/react'
import { getCloseDateState, getValueShare, isClosed, isOverdue, isSummaryRow, LOST, WON } from './pipeline'
import type { IFeature } from './features'

/** The value a cell shows, taking grouping into account. */
const getShownValue = (grid: IGrid, record: IRecord, columnName: string) => {
    const grouping = grid.modules.find('grouping')
    const column = grid.provider.getColumnsMap()[columnName]
    if (column && grouping?.isColumnGrouped(column)) {
        return grouping.isRowGroupedBy(record, columnName) ? record.getValue(grouping.getGroupedValueColumnName(record, columnName)) : undefined
    }
    return isSummaryRow(record) ? undefined : record.getValue(columnName)
}

const CLOSE_DATE_ICONS = { overdue: 'Warning', dueThisWeek: 'Clock' }
const CLOSE_DATE_HUES = { overdue: '#d13438', dueThisWeek: '#c19c00' }
const VALUE_HUE = '#107c10'
//from untinted to strong green by deal size
const VALUE_STRENGTHS: (ITintStrength | undefined)[] = [undefined, 'subtle', 'strong']

/** An icon before overdue and due close dates. */
const statusIcons: IGridModule = {
    name: 'statusIcons',
    onLoad: grid => {
        grid.cells.hooks.control.add((result, { record, columnName }) => {
            const value = getShownValue(grid, record, columnName)
            const state = columnName === 'closedate' && !isClosed(record) ? getCloseDateState(value) : undefined
            if (state) {
                result.control.parameters.PrefixIcon = { raw: { iconName: CLOSE_DATE_ICONS[state] } }
            }
        })
    },
}

/** Close dates tinted red when overdue and amber when due this week, and Value tinted by deal size. */
const colourRules: IGridModule = {
    name: 'colourRules',
    onLoad: grid => {
        grid.cells.hooks.theme.add((builder, { record, columnName }) => {
            const value = getShownValue(grid, record, columnName)
            if (value == null || isClosed(record)) {
                return
            }
            const state = columnName === 'closedate' ? getCloseDateState(value) : undefined
            if (state) {
                builder.tint(CLOSE_DATE_HUES[state])
            }
            const strength = columnName === 'value' ? VALUE_STRENGTHS[Math.min(Math.floor(getValueShare(Number(value)) * VALUE_STRENGTHS.length), VALUE_STRENGTHS.length - 1)] : undefined
            if (strength) {
                builder.tint(VALUE_HUE, strength)
            }
        })
    },
}

/** What the colours and icons in Close date mean. */
const headerExtras: IGridModule = {
    name: 'headerExtras',
    onLoad: grid => {
        grid.columns.headers.hooks.adornments.add((adornments, header) => {
            const legend = LEGENDS[header.getColumn()?.name ?? '']
            if (legend) {
                adornments.push({ key: 'legend', placement: 'suffix', title: legend, onRender: () => <Icon iconName='Info' /> })
            }
        })
    },
}

const LEGENDS: { [columnName: string]: string } = {
    closedate: 'Red when overdue, amber when due this week',
}

/** Commands in the close date of an overdue deal that push it back. */
const overdueActions: IGridModule = {
    name: 'overdueActions',
    onLoad: grid => {
        //room for the commands beside the date
        grid.columns.hooks.definitions.add(columnDefs => {
            columnDefs.find(colDef => colDef.colId === 'closedate')!.initialWidth = 320
        })
        //the field saves the deal while auto-save is on
        const pushBack = (deal: IRecord, days: number) => grid.fields.get(deal, 'closedate').setValue(dayjs().add(days, 'day').startOf('day').toDate())
        grid.cells.hooks.commands.add((result, { record, columnName }) => {
            if (columnName !== 'closedate' || !isOverdue(record) || getShownValue(grid, record, columnName) == null) {
                return
            }
            result.commands.push({ key: 'pushWeek', text: 'Push a week', iconName: 'Forward', onExecute: () => { pushBack(record, 7) } })
            result.commands.push({ key: 'pushMonth', text: 'Push a month', iconName: 'Calendar', onExecute: () => { pushBack(record, 30) } })
        })
    },
}

type ICondition = ComponentFramework.PropertyHelper.DataSetApi.ConditionExpression

//the filter writes option set values as strings
const OPEN_DEALS: ICondition[] = [{ attributeName: 'stage', conditionOperator: Operators.NotIn.Value, value: [String(WON), String(LOST)] }]
const today = () => dayjs().format('YYYY-MM-DD')

const QUICK_VIEWS: { [columnName: string]: { key: string; text: string; iconName: string; conditions: ICondition[] }[] } = {
    closedate: [
        { key: 'overdue', text: 'Overdue', iconName: 'Warning', conditions: [...OPEN_DEALS, { attributeName: 'closedate', conditionOperator: Operators.OnOrBefore.Value, value: dayjs().subtract(1, 'day').format('YYYY-MM-DD') }] },
        { key: 'dueThisWeek', text: 'Due this week', iconName: 'Clock', conditions: [...OPEN_DEALS, { attributeName: 'closedate', conditionOperator: Operators.OnOrAfter.Value, value: today() }, { attributeName: 'closedate', conditionOperator: Operators.OnOrBefore.Value, value: dayjs().add(7, 'day').format('YYYY-MM-DD') }] },
    ],
    value: [
        { key: 'bigDeals', text: 'Deals over $25,000', iconName: 'Money', conditions: [{ attributeName: 'value', conditionOperator: Operators.GreaterThan.Value, value: '25000' }] },
    ],
}

/** A Quick views section in the menus of Close date and Value, each view a ready-made filter. */
const quickViews: IGridModule = {
    name: 'quickViews',
    onLoad: grid => {
        const provider = grid.provider
        const show = (conditions: ICondition[] | null) => {
            provider.setFiltering(conditions ? { filterOperator: Type.And.Value, conditions } : null)
            provider.refresh()
        }
        grid.columns.headers.hooks.menuSections.add((sections, header) => {
            const views = QUICK_VIEWS[header.getColumn()?.name ?? '']
            if (!views) {
                return
            }
            sections.push({
                key: 'quickViews',
                title: 'Quick views',
                commands: [
                    ...views.map(view => ({ key: view.key, text: view.text, iconName: view.iconName, onExecute: () => show(view.conditions) })),
                    { key: 'showAll', text: 'Show all deals', iconName: 'ClearFilter', onExecute: () => show(null) },
                ],
            })
        })
    },
}

const FORM_SECTIONS = [
    { label: 'Deal', columnNames: ['name', 'owner', 'stage'] },
    { label: 'Money', columnNames: ['value', 'discount', 'probability', 'recurring'] },
    { label: 'Timing', columnNames: ['closedate', 'nextstep'] },
]

/** The deal in a form, saved from its ribbon. */
const DealForm = (props: { deal: IRecord }) => {
    return <Form.Root key={props.deal.getRecordId()} onLoad={async () => ({ record: props.deal })}>
        <Form.Ribbon />
        {/* why the CRM refused the last save */}
        <Form.Notifications />
        {FORM_SECTIONS.map(section => <Form.Section key={section.label} label={section.label} layout={{ lg: 2 }} cellLabelPosition='Top'>
            {section.columnNames.map(columnName => <Form.Field key={columnName} name={columnName}>
                <Form.Cell>
                    <Form.Control />
                </Form.Cell>
            </Form.Field>)}
        </Form.Section>)}
    </Form.Root>
}

const DealPanel = (props: { deal?: IRecord; onDismiss: () => void }) => <Panel isOpen={!!props.deal} headerText={props.deal?.getValue('name')} type={PanelType.medium} isLightDismiss onDismiss={props.onDismiss}>
    {props.deal && <DealForm key={props.deal.getRecordId()} deal={props.deal} />}
</Panel>

/** The Deal link and an Open in a form command beside every deal's name, both opening the deal in a panel. */
const createOpenInForm = (onOpenDeal: (deal: IRecord) => void): IGridModule => ({
    name: 'openInForm',
    onLoad: grid => {
        grid.columns.hooks.definitions.add(columnDefs => {
            const name = columnDefs.find(colDef => colDef.colId === 'name')!
            name.context = { ...name.context, isPrimary: true }
        })
        grid.cells.hooks.commands.add((result, { record, columnName }) => {
            if (columnName !== 'name' || isSummaryRow(record)) {
                return
            }
            result.commands.push({ key: 'openInForm', text: 'Open in a form', iconOnly: true, iconName: 'OpenPane', onExecute: () => grid.openRecord({ record, reference: record.getNamedReference(), columnName }) })
        })
        //a handled request is not passed on to the provider
        grid.hooks.openRecord.add(request => {
            request.isHandled = true
            onOpenDeal(request.record)
        })
    },
})

export const AT_A_GLANCE: { [feature: string]: IFeature } = {
    statusIcons: () => ({ modules: [statusIcons] }),
    colourRules: () => ({ modules: [colourRules] }),
    headerExtras: () => ({ modules: [headerExtras] }),
    overdueActions: () => ({ modules: [overdueActions] }),
    quickViews: () => ({ modules: [quickViews] }),
    dealForm: ({ openedDeal, onOpenDeal }) => ({
        modules: [createOpenInForm(onOpenDeal)],
        frame: { overlays: [<DealPanel key='dealPanel' deal={openedDeal} onDismiss={() => onOpenDeal(undefined)} />] },
    }),
}
`,se=`import { IGrid, IGridModule } from '@talxis/base-controls'
import { IRecord } from '@talxis/base-controls/data'
import { findDeal, isClosed, isSummaryRow, LOST, WON } from './pipeline'
import type { IFeature } from './features'

//the field saves the deal while auto-save is on
const closeDeal = async (grid: IGrid, deal: IRecord, stage: number) => {
    deal.setValue('probability', stage === WON ? 100 : 0)
    const result = await grid.fields.get(deal, 'stage').setValue(stage)
    //a refused save leaves the deal as it was
    if (result && !result.success) {
        deal.clearChanges()
    }
}

/** Mark as won and Mark as lost in the actions column; on a selected deal they close every selected deal. */
const dealCommands: IGridModule = {
    name: 'dealCommands',
    onLoad: grid => {
        const provider = grid.provider
        const closeDeals = async (deal: IRecord, stage: number) => {
            const selectedIds = provider.getSelectedRecordIds()
            const targets = selectedIds.includes(deal.getRecordId()) ? selectedIds.map(recordId => findDeal(provider, recordId)) : [deal]
            await Promise.all(targets.filter((target): target is IRecord => !!target && !isClosed(target)).map(target => closeDeal(grid, target, stage)))
        }
        const columns = grid.columns
        columns.hooks.definitions.add(columnDefs => {
            //an unbound column that holds only the commands below
            columnDefs.push(columns.createUnboundColDef({ colId: 'actions', headerName: 'Outcome', pinned: 'right', initialWidth: 96 }))
        })
        grid.cells.hooks.commands.add((result, { record, columnName }) => {
            if (columnName !== 'actions' || isSummaryRow(record) || isClosed(record)) {
                return
            }
            result.commands.push({ key: 'won', text: 'Mark as won', iconOnly: true, iconName: 'Trophy2', onExecute: () => { closeDeals(record, WON) } })
            result.commands.push({ key: 'lost', text: 'Mark as lost', iconOnly: true, iconName: 'Cancel', onExecute: () => { closeDeals(record, LOST) } })
        })
    },
}

/** Paints won deals green and lost ones red. */
const closedDealColours: IGridModule = {
    name: 'closedDealColours',
    onLoad: grid => {
        grid.cells.hooks.theme.add((builder, { record }) => {
            if (isSummaryRow(record) || !isClosed(record)) {
                return
            }
            builder.tint(Number(record.getValue('stage')) === WON ? '#107c10' : '#d13438')
        })
    },
}

/** Locks won and lost deals as a whole. */
const lockClosedDeals: IGridModule = {
    name: 'lockClosedDeals',
    onLoad: grid => {
        grid.modules.observe('editing', editing => editing.locks.hooks.row.add((result, { record }) => {
            if (!isSummaryRow(record) && isClosed(record)) {
                result.isLocked = true
            }
        }))
    },
}

export const CLOSING_DEALS: { [feature: string]: IFeature } = {
    rowActions: () => ({ modules: [dealCommands] }),
    closedDealColours: () => ({ modules: [closedDealColours] }),
    lockClosedDeals: () => ({ modules: [lockClosedDeals] }),
}
`,ie=`import dayjs from 'dayjs'
import { AggregationFunction, DataType, DataTypes, IColumn, IRawRecord, Operators } from '@talxis/base-controls/data'

export const DEAL_PRIMARY_ID = 'docs_dealid'

//what sorting, filtering, grouping and editing read off a column
const metadataFor = (dataType: DataType) => ({
    IsValidForGrid: true,
    IsValidForUpdate: true,
    CanBeGrouped: true,
    SupportedFilterConditionOperators: Operators.GetOperatorsForDataType(dataType).map(operator => operator.Value),
})

const TOTALS: AggregationFunction[] = ['sum', 'avg', 'max', 'min']

const column = (name: string, displayName: string, dataType: DataType, visualSizeFactor: number, metadata: object = {}): IColumn => ({
    name, displayName, dataType, visualSizeFactor, metadata: { ...metadataFor(dataType), ...metadata },
})

export const DEAL_COLUMNS: IColumn[] = [
    column('name', 'Deal', DataTypes.SingleLineText, 230),
    column('stage', 'Stage', DataTypes.OptionSet, 130, { OptionSet: [
        { Value: 1, Label: 'Qualify', Color: '#605e5c' },
        { Value: 2, Label: 'Propose', Color: '#0078d4' },
        { Value: 3, Label: 'Negotiate', Color: '#c19c00' },
        { Value: 4, Label: 'Won', Color: '#107c10' },
        { Value: 5, Label: 'Lost', Color: '#a4262c' },
    ] }),
    column('value', 'Value', DataTypes.Currency, 130, { SupportedAggregations: TOTALS }),
    column('discount', 'Discount (%)', DataTypes.Decimal, 120, { SupportedAggregations: TOTALS, Precision: 1 }),
    column('closedate', 'Close date', DataTypes.DateAndTimeDateOnly, 120),
    column('probability', 'Probability (%)', DataTypes.WholeNone, 130, { SupportedAggregations: TOTALS }),
    column('owner', 'Account manager', DataTypes.SingleLineText, 160),
    column('recurring', 'Recurring', DataTypes.TwoOptions, 100, { OptionSet: [
        { Value: 0, Label: 'No', Color: '#605e5c' },
        { Value: 1, Label: 'Yes', Color: '#107c10' },
    ] }),
    column('nextstep', 'Next step', DataTypes.SingleLineTextArea, 170),
    column('notes', 'Notes', DataTypes.Multiple, 280),
]

const ACCOUNTS = ['Contoso', 'Fabrikam', 'Northwind', 'Adventure Works', 'Litware', 'Tailspin Toys', 'Woodgrove Bank', 'Proseware', 'Alpine Ski House', 'Wide World Importers']
const DEALS = ['CRM rollout', 'Support renewal', 'Data migration', 'Licence upgrade', 'Onboarding package']
const OWNERS = ['Anna Novak', 'Ben Carter', 'Chloé Martin', 'David Kim']
const PROBABILITIES = [20, 45, 70, 100]
const NEXT_STEPS = ['Send the proposal', 'Book a demo', 'Chase the signature', 'Agree the scope', 'Review the contract']
const NOTES = ['Waiting on legal.', 'The new sponsor wants a fresh demo.', 'Asked for a discount on the second year.', 'Procurement needs three references.', 'No reply since the last call.']

const today = dayjs().startOf('day')

//30 deals whose close dates fall around today
export const DEAL_ROWS: IRawRecord[] = Array.from({ length: 30 }, (_, index) => ({
    [DEAL_PRIMARY_ID]: \`deal-\${index + 1}\`,
    name: \`\${ACCOUNTS[index % ACCOUNTS.length]}: \${DEALS[(index + Math.floor(index / ACCOUNTS.length)) % DEALS.length]}\`,
    owner: OWNERS[index % OWNERS.length],
    stage: index % 9 === 4 ? 5 : (index % 4) + 1,
    value: 4000 + ((index * 7) % 12) * 2500,
    probability: index % 9 === 4 ? 0 : PROBABILITIES[index % PROBABILITIES.length],
    closedate: index % 6 === 0 ? null : today.add(index * 5 - 35, 'day').toISOString(),
    recurring: index % 3 !== 0,
    discount: (index % 5) * 2.5,
    nextstep: NEXT_STEPS[index % NEXT_STEPS.length],
    notes: NOTES[index % NOTES.length],
}))
`,le=`import { IAttributeMetadata, IColumn, IMemoryProviderEntityMetadata, IRecord, IRecordSaveOperationResult, MemoryDataProvider } from '@talxis/base-controls/data'
import { DEAL_COLUMNS, DEAL_PRIMARY_ID, DEAL_ROWS } from './dealData'

//a copy of the deals for the provider to save into
export const deals = DEAL_ROWS.map(row => ({ ...row }))

export const metadata: IMemoryProviderEntityMetadata = { PrimaryIdAttribute: DEAL_PRIMARY_ID, PrimaryNameAttribute: 'name', LogicalName: 'docs_deal' }

//what the CRM allows in each column
const RULES: { [columnName: string]: IAttributeMetadata } = {
    //every deal needs a name
    name: { RequiredLevel: 2 },
    //the CRM assigns the account manager
    owner: { IsValidForUpdate: false },
    probability: { MinValue: 0, MaxValue: 100 },
}

//wide enough for the header and its lock icon
const WIDTHS: { [columnName: string]: number } = { probability: 150, owner: 190 }

//a copy of each column for the provider to write into
export const dealColumns: IColumn[] = DEAL_COLUMNS.map((column, order) => ({
    ...column, order, visualSizeFactor: WIDTHS[column.name] ?? column.visualSizeFactor, metadata: { ...column.metadata, ...RULES[column.name] },
}))

const MAX_DISCOUNT = 20

//stands in for a slow CRM
export class DealsProvider extends MemoryDataProvider {
    public async onRecordSave(deal: IRecord): Promise<IRecordSaveOperationResult> {
        await new Promise(resolve => setTimeout(resolve, 600))
        //the CRM refuses a discount the sales director has not approved
        if (Number(deal.getValue('discount')) > MAX_DISCOUNT) {
            return { recordId: deal.getRecordId(), success: false, fields: [], errors: [{ fieldName: 'discount', message: 'A discount over 20% needs the sales director to approve it.' }] }
        }
        return super.onRecordSave(deal)
    }
}
`,de=`import React from 'react'
import { IGridModule, IGridProps } from '@talxis/base-controls'
import { IDataProvider, IRecord } from '@talxis/base-controls/data'
import { AT_A_GLANCE } from './atAGlance'
import { CLOSING_DEALS } from './closingDeals'
import { PIPELINE_REVIEW, useStageGrouping } from './pipelineReview'
import { READ_ONLY_LIST } from './readOnlyList'
import { SPREADSHEET } from './spreadsheet'

//turns the Features panel's switches into grid props

/** What the Features panel has switched on, with the row selection mode when rows can be selected. */
export interface IFeatureSwitches {
    rowSelection?: 'single' | 'multiple' | false
    [feature: string]: boolean | string | undefined
}

/** What is drawn around the grid. */
interface IFeatureFrameProps {
    /** Drawn beside the grid, such as panels. */
    overlays?: JSX.Element[]
    children?: JSX.Element
}

/** What a feature adds to the grid, and to what is drawn around it. */
export type IFeatureProps = Omit<Partial<IGridProps>, 'modules'> & { modules?: IGridModule[]; frame?: IFeatureFrameProps }

/** What the feature code shares. */
export interface IFeatureContext {
    switches: IFeatureSwitches
    /** The deal open in a form, if any. */
    openedDeal?: IRecord
    onOpenDeal: (deal?: IRecord) => void
}

export type IFeature = (context: IFeatureContext) => IFeatureProps

const FEATURES: { [feature: string]: IFeature } = { ...AT_A_GLANCE, ...READ_ONLY_LIST, ...SPREADSHEET, ...PIPELINE_REVIEW, ...CLOSING_DEALS }

/** The deal's name stays in view while nothing is grouped. */
const createPinnedName = (provider: IDataProvider): IGridModule => ({
    name: 'pinnedName',
    onLoad: grid => {
        grid.columns.hooks.definitions.add(columnDefs => {
            if (provider.grouping.getGroupBys().length === 0) {
                columnDefs.find(colDef => colDef.colId === 'name')!.pinned = 'left'
            }
        })
    },
})

const getBaseProps = (provider: IDataProvider): IFeatureProps => ({
    //the grid shades every other row unless told not to
    enableZebra: false,
    modules: [createPinnedName(provider)],
})

//modules and overlays add up across the features
const combine = (props: IFeatureProps, added: IFeatureProps): IFeatureProps => ({
    ...props,
    ...added,
    modules: [...props.modules ?? [], ...added.modules ?? []],
    frame: { ...props.frame, ...added.frame, overlays: [...props.frame?.overlays ?? [], ...added.frame?.overlays ?? []] },
})

export const useFeatures = (provider: IDataProvider, switches: IFeatureSwitches): IFeatureProps => {
    const [openedDeal, setOpenedDeal] = React.useState<IRecord>()
    useStageGrouping(provider, switches)
    const context: IFeatureContext = { switches, openedDeal, onOpenDeal: setOpenedDeal }
    return Object.keys(FEATURES).filter(feature => switches[feature]).map(feature => FEATURES[feature](context)).reduce(combine, getBaseProps(provider))
}

/** Draws the grid with the panels the features open. */
export const FeatureFrame = (props: IFeatureFrameProps) => <>
    {props.children}
    {props.overlays}
</>
`,ce=`import dayjs from 'dayjs'
import { IDataProvider, IRecord } from '@talxis/base-controls/data'
import { deals } from './deals'

export const WON = 4
export const LOST = 5

//a group or a total row stands for many deals
export const isSummaryRow = (record: IRecord) => record.getDataProvider().getSummarizationType() !== 'none'

export const isClosed = (deal: IRecord) => [WON, LOST].includes(Number(deal.getValue('stage')))

/** Whether a close date has passed, or falls within the next seven days. */
export const getCloseDateState = (closeDate: Date | null | undefined) => {
    if (!closeDate) {
        return undefined
    }
    const days = dayjs(closeDate).startOf('day').diff(dayjs().startOf('day'), 'day')
    return days < 0 ? 'overdue' : days <= 7 ? 'dueThisWeek' : undefined
}

export const isOverdue = (deal: IRecord) => !isSummaryRow(deal) && !isClosed(deal) && getCloseDateState(deal.getValue('closedate')) === 'overdue'

const LARGEST_VALUE = Math.max(...deals.map(deal => Number(deal.value)))

/** How big a value is next to the largest deal, from 0 to 1. */
export const getValueShare = (value: number) => value / LARGEST_VALUE

//a grouped deal is held by the provider of its group
export const findDeal = (provider: IDataProvider, recordId: string) => [provider, ...provider.getGroupedRecordDataProviders(true)].map(source => source.getRecordsMap()[recordId]).find(Boolean)
`,pe=`import React from 'react'
import { createAggregationModule, createGroupingModule, createRowSelectionModule } from '@talxis/base-controls'
import { IAggregationMetadata, IDataProvider, IGroupByMetadata } from '@talxis/base-controls/data'
import type { IFeature, IFeatureSwitches } from './features'

export const PIPELINE_REVIEW: { [feature: string]: IFeature } = {
    rowSelection: ({ switches }) => ({
        modules: [createRowSelectionModule({ mode: switches.rowSelection || 'multiple' })],
    }),
    //Pipeline review opens with the stage groups expanded
    grouping: ({ switches }) => ({ modules: [createGroupingModule({ defaultExpandedLevel: switches.groupByStage ? 0 : -1 })] }),
    aggregation: () => ({ modules: [createAggregationModule()] }),
}

const STAGE_GROUP: IGroupByMetadata = { alias: 'stage_group', columnName: 'stage' }

const STAGE_TOTALS: IAggregationMetadata[] = [
    { alias: 'value_sum', columnName: 'value', aggregationFunction: 'sum' },
    { alias: 'probability_avg', columnName: 'probability', aggregationFunction: 'avg' },
]

/** Resets the groups and totals when their switches change, to stage groups for groupByStage. */
export const useStageGrouping = (provider: IDataProvider, switches: IFeatureSwitches) => {
    const isByStage = !!switches.groupByStage && !!switches.grouping
    React.useEffect(() => {
        const groupBys = provider.grouping.getGroupBys()
        const aggregations = provider.aggregation.getAggregations()
        if (!groupBys.length && !aggregations.length && !isByStage) {
            return
        }
        //clear() would leave an ungrouped column read-only
        groupBys.forEach(groupBy => provider.grouping.removeGroupBy(groupBy.alias))
        aggregations.forEach(aggregation => provider.aggregation.removeAggregation(aggregation.alias))
        if (isByStage) {
            provider.grouping.addGroupBy(STAGE_GROUP)
        }
        if (isByStage && switches.aggregation) {
            STAGE_TOTALS.forEach(total => provider.aggregation.addAggregation(total))
        }
        provider.refresh()
    }, [switches.grouping, switches.aggregation, isByStage])
}
`,me=`import { createFilteringModule, createSortingModule } from '@talxis/base-controls'
import type { IFeature } from './features'

export const READ_ONLY_LIST: { [feature: string]: IFeature } = {
    sorting: () => ({ modules: [createSortingModule()] }),
    filtering: () => ({ modules: [createFilteringModule()] }),
    optionSetColors: () => ({ enableOptionSetColors: true }),
    zebra: () => ({ enableZebra: true }),
}
`,ue=`import { createCellSelectionModule, createClipboardModule, createEditingModule, IGridModule } from '@talxis/base-controls'
import type { IFeature } from './features'

//a little roomier than Excel's 20 pixels
const COMPACT_ROW_HEIGHT = 28

/** Recurring is edited right in its cell. */
const recurringSwitch: IGridModule = {
    name: 'recurringSwitch',
    onLoad: grid => {
        grid.columns.hooks.definitions.add(columnDefs => {
            const recurring = columnDefs.find(colDef => colDef.colId === 'recurring')!
            recurring.context = { ...recurring.context, oneClickEdit: true }
        })
    },
}

export const SPREADSHEET: { [feature: string]: IFeature } = {
    //the Auto-save switch is the editing module's enableAutoSave option
    editing: ({ switches }) => ({
        modules: [createEditingModule({ enableAutoSave: !!switches.autoSave }), recurringSwitch],
    }),
    cellSelection: () => ({ modules: [createCellSelectionModule()] }),
    clipboard: () => ({ modules: [createClipboardModule()] }),
    compactRows: () => ({ rowHeight: COMPACT_ROW_HEIGHT }),
}
`,ge=`//names each module for TypeScript; none of their onLoads returns anything
declare module '@talxis/base-controls' {
    interface IGridModuleMap {
        statusIcons: void
        colourRules: void
        headerExtras: void
        overdueActions: void
        quickViews: void
        openInForm: void
        recurringSwitch: void
        dealCommands: void
        closedDealColours: void
        lockClosedDeals: void
        pinnedName: void
    }
}

export {}
`,ye=`import { StoreOpenings } from './StoreOpenings'

export const GridExample = () => <StoreOpenings />
`,he=`import { createMemoryCustomColumnsModule, createMemoryDependenciesModule, createMemoryLookupManyModule, createMemoryTaskChecklistModule, createMemoryTemplatesModule, createRowSelectionModule, createTaskDraggingModule, createTaskEditingModule, DatasetControl, ICustomColumnRow, ICustomColumnValuesRow, IMemoryTemplate, ITaskGridLoadResult, ITaskRuntime, MemoryTable, MemoryTaskStore, TaskGrid, createBarDraggingModule, createLibraryModule, createLinksModule, createMemoryMarkersModule, createMemoryNonWorkingDaysModule, IGantt, IMemoryMarker, createTaskDrawingModule, createTaskSelectionModule, createTaskTooltipModule, TaskGantt } from '@talxis/base-controls'
import type { IRecord } from '@talxis/base-controls/data'
import dayjs from 'dayjs'
import React from 'react'
import { CHECKLIST_ITEMS, DEPENDENCIES, HOLIDAYS, LOOKUP_MANY_COLUMNS, LOOKUP_MANY_SOURCES, LOOKUP_MANY_VALUES, PLAN_FIELD_MAPPING, PLAN_METADATA, PLAN_VIEW_COLUMNS, PLANS, STANDARD_OPENING, TASK_COLUMNS } from './plans'

//the templates and custom columns every store's plan shares
const templates = new MemoryTable<IMemoryTemplate>({ idKey: 'id', rows: [STANDARD_OPENING] })
const PLAN_COLUMNS = new MemoryTable<ICustomColumnRow>({ idKey: 'name', rows: [{ name: 'budget', displayName: 'Budget', dataType: 'Currency', precision: 0 }, { name: 'supplier', displayName: 'Supplier', dataType: 'SingleLine.Text' }] })
const PLAN_COLUMN_VALUES = new MemoryTable<ICustomColumnValuesRow>({ idKey: 'taskId' })

interface IOpeningPlanProps {
    store: IRecord
    /** The opening date as the form holds it, saved or not. */
    openingDate: Date | null
}

const toMarkers = (openingDay: string): IMemoryMarker[] => openingDay ? [{ id: 'opening', text: 'Opening', date: openingDay, color: '#107c10' }] : []

//the store's own TaskGrid.DatasetControl, with a Gantt beside its task grid
export const OpeningPlan = (props: IOpeningPlanProps) => {
    const tasks = PLANS[props.store.getRecordId()]
    const openingDay = props.openingDate ? dayjs(props.openingDate).format('YYYY-MM-DD') : ''
    const [gantt, setGantt] = React.useState<IGantt>()
    const [markers] = React.useState(() => new MemoryTable<IMemoryMarker>({ idKey: 'id', rows: toMarkers(openingDay) }))

    //the Opening marker moves as soon as the date in the form changes
    React.useEffect(() => {
        markers.delete(markers.getRows().map(marker => marker.id))
        markers.insert(toMarkers(openingDay))
        gantt?.modules.find('markers')?.reload()
    }, [gantt, openingDay])

    const loadPlan = (taskRuntime: ITaskRuntime): ITaskGridLoadResult => ({
        store: new MemoryTaskStore({ taskRuntime, tasks, metadata: PLAN_METADATA, columns: TASK_COLUMNS }),
        fieldMapping: PLAN_FIELD_MAPPING,
        getViews: async () => [{ id: 'plan', name: 'Opening plan' }],
        getView: async () => ({ columns: PLAN_VIEW_COLUMNS }),
    })

    const planModules = [
        createTaskDraggingModule(),
        createMemoryLookupManyModule({ sources: LOOKUP_MANY_SOURCES, columns: LOOKUP_MANY_COLUMNS, values: LOOKUP_MANY_VALUES }),
        createMemoryTaskChecklistModule({ items: CHECKLIST_ITEMS }),
        //the Gantt's links draw these
        createMemoryDependenciesModule({ dependencies: DEPENDENCIES }),
        //From template creates its tasks in the store's own table
        createMemoryTemplatesModule({ tasks, templates }),
        //Budget and Supplier in Edit columns
        createMemoryCustomColumnsModule({
            columns: PLAN_COLUMNS,
            values: PLAN_COLUMN_VALUES,
            enableCreation: true,
            enableDeletion: true,
        }),
    ]

    const ganttModules = [
        createLibraryModule(),
        //today is marked as well
        createMemoryMarkersModule({ markers }),
        //weekends are shaded as well
        createMemoryNonWorkingDaysModule({ nonWorkingDays: HOLIDAYS }),
        //a dropped bar saves its dates through the task editing module
        createBarDraggingModule(),
        //a drag along the row of a task without dates draws them
        createTaskDrawingModule(),
        createTaskSelectionModule(),
        createTaskTooltipModule(),
        createLinksModule(),
    ]

    return <TaskGrid.DatasetControl modules={planModules} enableCreation enableEditing enableDeletion onLoad={loadPlan} height='500px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <TaskGantt.ZoomSlider />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                {/* New, From template, Edit, Delete, Zoom to fit and Go to today */}
                <TaskGrid.DatasetControl.Ribbon />
                <DatasetControl.EditColumns />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <TaskGantt.Split defaultGanttSize={75}>
                <TaskGrid.Root defaultExpandedLevel={0} modules={[createRowSelectionModule({ mode: 'multiple' }), createTaskEditingModule()]} />
                <TaskGantt.Root modules={ganttModules} onSetup={setGantt} />
            </TaskGantt.Split>
        </DatasetControl.Body>
    </TaskGrid.DatasetControl>
}
`,Se=`import React from 'react'
import { Form } from '@talxis/base-controls'
import type { IRecord } from '@talxis/base-controls/data'
import { OpeningPlan } from './OpeningPlan'

//edits the same record the list shows
export const StoreForm = (props: { store: IRecord }) => {
    //one field per column the list shows after Edit columns
    const columns = props.store.getColumns().filter(column => !column.isHidden)
    const [openingDate, setOpeningDate] = React.useState<Date | null>(props.store.getValue('openingdate'))

    const onFieldValueChanged = (name: string, value: Date | null) => {
        if (name === 'openingdate') {
            setOpeningDate(value)
        }
    }

    return <Form.Root onLoad={async () => ({ record: props.store })} onFieldValueChanged={onFieldValueChanged}>
        <Form.Ribbon />
        <Form.Section label='Details' layout={{ lg: 2 }} cellLabelPosition='Top'>
            {columns.map(column => <Form.Field key={column.name} name={column.name}>
                <Form.Cell><Form.Control /></Form.Cell>
            </Form.Field>)}
        </Form.Section>
        <Form.Section label='Opening plan'>
            <OpeningPlan store={props.store} openingDate={openingDate} />
        </Form.Section>
    </Form.Root>
}
`,ke=`import { Map, useTheme } from '@talxis/base-controls'

//OpenStreetMap's own tiles are light only
const DARK_TILES = {
    tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ',
}

//a pin for each store of the DatasetControl around it, with a popup of its fields
export const StoreMap = () => {
    const isDark = useTheme().isInverted
    return <Map.Leaflet.Root fieldMapping={{ latitude: 'lat', longitude: 'lng' }} {...(isDark ? DARK_TILES : {})} />
}
`,fe=`import { Grid, createAggregationModule, createEditingModule, createFilteringModule, createRowSelectionModule, createSortingModule, DatasetControl, IDatasetControlView, IDatasetControlViewsStore, IGrid, Panel, useDatasetControl } from '@talxis/base-controls'
import { IRecord, Operators, Type } from '@talxis/base-controls/data'
import { PanelType } from '@fluentui/react'
import React from 'react'
import { createStoresProvider, OPEN, VIEW_COLUMNS } from './stores'
import { StoresRibbon } from './StoresRibbon'
import { StoreForm } from './StoreForm'
import { StoreMap } from './StoreMap'

//what a view draws the stores with, read through getView().data
interface IStoreViewData {
    ui: 'map'
}

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All stores' },
    { id: 'notopen', name: 'Not open yet' },
    { id: 'map', name: 'On the map' },
]

//the view the user made their default, kept while the page is open
let defaultViewId = 'all'

const loadStores = async (): Promise<IDatasetControlViewsStore<IStoreViewData>> => ({
    provider: createStoresProvider(),
    getViews: async () => VIEWS.map(view => ({ ...view, default: view.id === defaultViewId })),
    getView: async (viewId, provider) => {
        switch (viewId) {
            case 'notopen':
                //the stores still to open, soonest first
                provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.DoesNotEqual.Value, value: String(OPEN) }] })
                provider.setSorting([{ name: 'openingdate', sortDirection: 0 }])
                return { columns: VIEW_COLUMNS }
            case 'map':
                return { columns: VIEW_COLUMNS, data: { ui: 'map' } }
            default:
                return { columns: VIEW_COLUMNS }
        }
    },
    setDefaultView: async viewId => {
        defaultViewId = viewId
    },
})

interface IStoresProps {
    onOpenStore: (store: IRecord) => void
}

//mounted anew by the control for every view
const Stores = (props: IStoresProps) => {
    const isMap = useDatasetControl<IStoreViewData>().getView()?.data?.ui === 'map'

    const onSetup = (grid: IGrid) => {
        //a click on a store's name opens it through this hook
        grid.hooks.openRecord.add(request => {
            //a handled request is not passed on to the provider
            request.isHandled = true
            props.onOpenStore(request.record)
        })
    }

    return <>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher enableSetDefault />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <StoresRibbon />
                {/* only the grid shows the columns it changes */}
                {!isMap && <DatasetControl.EditColumns />}
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            {/* both draw the control's provider and follow its quick find */}
            {isMap
                ? <StoreMap />
                : <Grid.ClientSide
                    onSetup={onSetup}
                    enableOptionSetColors
                    modules={[createRowSelectionModule({ mode: 'multiple' }), createEditingModule(), createSortingModule(), createFilteringModule(), createAggregationModule()]} />}
        </DatasetControl.Body>
    </>
}

export const StoreOpenings = () => {
    const [openedStore, setOpenedStore] = React.useState<IRecord>()

    return <>
        <DatasetControl.Root onLoad={loadStores} height='520px'>
            <Stores onOpenStore={setOpenedStore} />
        </DatasetControl.Root>
        <Panel isOpen={!!openedStore} type={PanelType.extraLarge} headerText={openedStore?.getNamedReference().name} isLightDismiss onDismiss={() => setOpenedStore(undefined)}>
            {openedStore && <StoreForm key={openedStore.getRecordId()} store={openedStore} />}
        </Panel>
    </>
}
`,Te=`import { DatasetControl, IRibbonCommand, useDataProvider, useDatasetControl } from '@talxis/base-controls'
import { OPEN } from './stores'

//DatasetControl.Ribbon calls onLoad again on every selection
export const StoresRibbon = () => {
    const provider = useDataProvider()
    const control = useDatasetControl()

    const markOpen = async (storeIds: string[]) => {
        const stores = storeIds.map(id => provider.getRecordsMap()[id])
        stores.forEach(store => store.setValue('status', OPEN))
        await provider.save(stores)
        //the same selection now has other commands
        await control.ribbon.reload()
    }

    const onLoad = (): IRibbonCommand[] => {
        const notOpenIds = provider.getSelectedRecordIds().filter(id => Number(provider.getRecordsMap()[id].getValue('status')) !== OPEN)
        return notOpenIds.length > 0 ? [{ id: 'markOpen', label: 'Mark ' + notOpenIds.length + ' as open', icon: { name: 'Shop' }, onExecute: () => markOpen(notOpenIds) }] : []
    }

    //Save and Discard changes act on every unsaved store
    return <DatasetControl.Ribbon enableSave enableDiscard onLoad={onLoad} />
}
`,be=`import { ILookupManyColumn, IMemoryLookupManySource, IMemoryLookupManyValues, IMemoryTaskChecklistItem, IMemoryTemplate, ITaskDependency, MemoryTable, IMemoryNonWorkingDay } from '@talxis/base-controls'
import { DataTypes, IColumn, IRawRecord } from '@talxis/base-controls/data'
import dayjs from 'dayjs'
import type { Dayjs } from 'dayjs'
import { STORES } from './stores'

//the columns that make the tree, and the ones the Gantt draws
export const PLAN_FIELD_MAPPING = { parentId: 'parentid', subject: 'subject', stackRank: 'stackrank', startDate: 'start', endDate: 'end', percentComplete: 'percentcomplete' }

//the tasks' own columns, the dates hidden from the grid
export const TASK_COLUMNS: IColumn[] = [
    { name: 'subject', displayName: 'Task', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 250 },
    { name: 'percentcomplete', displayName: 'Progress', dataType: DataTypes.WholeNone, visualSizeFactor: 100 },
    { name: 'start', displayName: 'Start', dataType: DataTypes.DateAndTimeDateOnly, isHidden: true },
    { name: 'end', displayName: 'End', dataType: DataTypes.DateAndTimeDateOnly, isHidden: true },
    { name: 'taskid', displayName: 'ID', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'parentid', displayName: 'Parent', dataType: DataTypes.LookupSimple, isHidden: true },
    { name: 'stackrank', displayName: 'Rank', dataType: DataTypes.SingleLineText, isHidden: true },
    { name: 'statecode', displayName: 'State', dataType: DataTypes.WholeNone, isHidden: true },
]

//the modules' columns as a view lists them
const MODULE_COLUMNS: IColumn[] = [
    { name: 'assignedto', displayName: 'Assigned to', dataType: DataTypes.LookupSimple, visualSizeFactor: 120 },
    { name: 'tags', displayName: 'Tags', dataType: DataTypes.LookupSimple, visualSizeFactor: 120 },
    { name: 'checklist__virtual', displayName: 'Checklist', dataType: DataTypes.LookupSimple, visualSizeFactor: 110 },
]

export const PLAN_VIEW_COLUMNS: IColumn[] = [TASK_COLUMNS[0], ...MODULE_COLUMNS, ...TASK_COLUMNS.slice(1)]

const TAGS = [
    { tagid: 'legal', name: 'Legal', color: '#d13438' },
    { tagid: 'design', name: 'Design', color: '#8764b8' },
    { tagid: 'construction', name: 'Construction', color: '#ca5010' },
    { tagid: 'equipment', name: 'Equipment', color: '#038387' },
    { tagid: 'hiring', name: 'Hiring', color: '#0078d4' },
    { tagid: 'marketing', name: 'Marketing', color: '#107c10' },
    { tagid: 'operations', name: 'Operations', color: '#69797e' },
]

//the head office team, and every store's manager
const PEOPLE = ['Sofia Berg', 'Lukas Weber', 'Amélie Laurent', 'Jonas Peeters', 'Hana Kovač', ...STORES.map(store => store.manager)].map(name => ({ personid: name, name }))

//what the Assigned to and Tags pickers offer, by entity
export const LOOKUP_MANY_SOURCES: { [entityName: string]: IMemoryLookupManySource } = {
    person: {
        records: new MemoryTable<IRawRecord>({ idKey: 'personid', rows: PEOPLE }),
        metadata: { PrimaryIdAttribute: 'personid', PrimaryNameAttribute: 'name', LogicalName: 'person', QuickFindColumns: ['name'] },
        columns: [{ name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true }],
    },
    tag: {
        records: new MemoryTable<IRawRecord>({ idKey: 'tagid', rows: TAGS }),
        metadata: { PrimaryIdAttribute: 'tagid', PrimaryNameAttribute: 'name', LogicalName: 'tag', QuickFindColumns: ['name'] },
        columns: [{ name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, isPrimary: true }, { name: 'color', displayName: 'Colour', dataType: DataTypes.SingleLineText, isHidden: true }],
    },
}

export const LOOKUP_MANY_COLUMNS: { [columnName: string]: ILookupManyColumn } = {
    assignedto: { displayName: 'Assigned to', entityName: 'person', appearance: { type: 'people' } },
    //each pill in its tag's colour
    tags: { displayName: 'Tags', entityName: 'tag', appearance: { type: 'colorful' } },
}

//public holidays in every country the chain opens in
export const HOLIDAYS = new MemoryTable<IMemoryNonWorkingDay>({ idKey: 'id', rows: [
    { id: 'newYear', date: '2025-01-01', description: "New Year's Day", recurrence: 'FREQ=YEARLY' },
    { id: 'labourDay', date: '2025-05-01', description: 'Labour Day', recurrence: 'FREQ=YEARLY' },
    { id: 'christmas', date: '2025-12-25', description: 'Christmas Day', recurrence: 'FREQ=YEARLY' },
] })

interface IStep {
    key: string
    subject: string
    parent?: string
    weeks: [number, number]
    //'manager' stands for the store's own manager
    people: string[]
    tags: string[]
    after?: string
    checklist?: string[]
}

//the standard opening, in weeks before the opening day, negative for weeks after it
const STEPS: IStep[] = [
    { key: 'lease', subject: 'Sign the lease', weeks: [30, 27], people: ['Sofia Berg'], tags: ['legal'] },
    { key: 'permits', subject: 'Get the permits', weeks: [26, 20], people: ['Sofia Berg', 'manager'], tags: ['legal'], after: 'lease', checklist: ['Building permit', 'Food hygiene licence', 'Signage permit'] },
    { key: 'fitout', subject: 'Fit out the store', weeks: [19, 3], people: ['Lukas Weber'], tags: ['construction'] },
    { key: 'design', parent: 'fitout', subject: 'Design the interior', weeks: [19, 16], people: ['Amélie Laurent'], tags: ['design'], after: 'permits' },
    { key: 'counter', parent: 'fitout', subject: 'Build the counter and seating', weeks: [15, 8], people: ['Lukas Weber'], tags: ['construction'], after: 'design' },
    { key: 'machines', parent: 'fitout', subject: 'Install the coffee machines', weeks: [7, 3], people: ['Lukas Weber'], tags: ['equipment', 'construction'], after: 'counter', checklist: ['Espresso machines', 'Grinders', 'Water filters'] },
    { key: 'team', subject: 'Hire and train the team', weeks: [10, 1], people: ['manager', 'Hana Kovač'], tags: ['hiring'], checklist: ['Post the jobs', 'Interview the candidates', 'Barista training'] },
    { key: 'launch', subject: 'Plan the opening day', weeks: [6, 0], people: ['manager', 'Jonas Peeters'], tags: ['marketing'], checklist: ['Send the invitations', 'Brief the local press', 'Opening offer'] },
    { key: 'review', subject: 'Review the first month', weeks: [-1, -5], people: ['manager', 'Sofia Berg'], tags: ['operations'], after: 'launch', checklist: ['Sales against the forecast', 'Customer feedback', 'Staff rota'] },
]

//From template adds these steps, without dates, under a task named after it
export const STANDARD_OPENING: IMemoryTemplate = {
    id: 'standardOpening',
    name: 'Standard store opening',
    children: STEPS.filter(step => !step.parent).map(step => ({
        data: { subject: step.subject },
        children: STEPS.filter(child => child.parent === step.key).map(child => ({ data: { subject: child.subject } })),
    })),
}

const today = dayjs().startOf('day')

//how far a task has come by today
const getProgress = (start: Dayjs, end: Dayjs) => today.isAfter(end) ? 100 : today.isBefore(start) ? 0 : Math.round(today.diff(start, 'day') / end.diff(start, 'day') * 10) * 10

const person = (name: string) => ({ id: { guid: name }, name, etn: 'person' })

//a tag's pill reads its colour from the reference's data
const tag = (tagid: string) => {
    const { name, color } = TAGS.find(candidate => candidate.tagid === tagid)!
    return { id: { guid: tagid }, name, etn: 'tag', data: { color } }
}

export const PLAN_METADATA = { PrimaryIdAttribute: 'taskid', LogicalName: 'storetask' }
//a table per store keeps the timeline on that store's tasks
export const PLANS: { [storeId: string]: MemoryTable<IRawRecord> } = {}
export const LOOKUP_MANY_VALUES = new MemoryTable<IMemoryLookupManyValues>({ idKey: 'taskId' })
export const CHECKLIST_ITEMS = new MemoryTable<IMemoryTaskChecklistItem>({ idKey: 'id' })
export const DEPENDENCIES = new MemoryTable<ITaskDependency>({ idKey: 'id' })

for (const store of STORES) {
    const opening = dayjs(store.openingdate)
    const taskId = (key: string) => store.storeid + '-' + key
    const tasks = STEPS.map((step, index) => {
        const id = taskId(step.key)
        //from the Monday of its first week to the Friday of its last
        const start = opening.subtract(step.weeks[0], 'week').subtract(5, 'day')
        const end = opening.subtract(step.weeks[1], 'week').subtract(1, 'day')
        const percentcomplete = getProgress(start, end)
        LOOKUP_MANY_VALUES.insert([{ taskId: id, values: { assignedto: step.people.map(name => person(name === 'manager' ? store.manager : name)), tags: step.tags.map(tag) } }])
        if (step.checklist) {
            //ticked as far as the task has come
            CHECKLIST_ITEMS.insert(step.checklist.map((name, item) => ({ id: id + '-' + item, taskId: id, name, isCompleted: item < Math.round(percentcomplete / 100 * step.checklist!.length) })))
        }
        if (step.after) {
            DEPENDENCIES.insert([{ id: taskId(step.after) + '-' + id, predecessorTaskId: taskId(step.after), successorTaskId: id, type: 'finishToStart' }])
        }
        //active (statecode 0), and ranked in the order of the steps
        return { taskid: id, parentid: step.parent ? [{ id: { guid: taskId(step.parent) }, etn: 'storetask' }] : null, stackrank: '0|' + (index + 1) + '00000:', statecode: 0, subject: step.subject, start: start.format('YYYY-MM-DD'), end: end.format('YYYY-MM-DD'), percentcomplete }
    })
    PLANS[store.storeid] = new MemoryTable<IRawRecord>({ idKey: 'taskid', rows: tasks })
}
`,Ie=`import { DataTypes, IColumn, MemoryDataProvider } from '@talxis/base-controls/data'
import dayjs from 'dayjs'

export const OPEN = 3

//each status is drawn as a tag in its colour
export const STATUSES = [
    { Value: 1, Label: 'Planned', Color: '#8764b8' },
    { Value: 2, Label: 'Fitting out', Color: '#ca5010' },
    { Value: OPEN, Label: 'Open', Color: '#107c10' },
]

//every column of a store, with its width in the grid
const COLUMNS: IColumn[] = [
    //the primary column, drawn as a link in the grid
    { name: 'name', displayName: 'Store', dataType: DataTypes.SingleLineText, isPrimary: true, visualSizeFactor: 160 },
    { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText, visualSizeFactor: 100 },
    { name: 'manager', displayName: 'Manager', dataType: DataTypes.SingleLineText, visualSizeFactor: 140 },
    { name: 'status', displayName: 'Status', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES }, visualSizeFactor: 110 },
    { name: 'openingdate', displayName: 'Opening date', dataType: DataTypes.DateAndTimeDateOnly, visualSizeFactor: 120 },
    //summed in the row pinned under the grid, in whole square metres
    { name: 'floorarea', displayName: 'Floor area (m²)', dataType: DataTypes.WholeNone, visualSizeFactor: 120, aggregation: { aggregationFunction: 'sum' }, metadata: { Precision: 0 } },
    { name: 'seats', displayName: 'Seats', dataType: DataTypes.WholeNone, visualSizeFactor: 80 },
]

//the columns the list opens with
export const VIEW_COLUMNS = [
    ...COLUMNS.filter(column => column.name !== 'seats'),
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal, isHidden: true },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal, isHidden: true },
]

//a Saturday, this many weeks from this week's
const saturdayIn = (weeks: number) => dayjs().day(6).add(weeks, 'week').format('YYYY-MM-DD')

//the new stores of a coffee chain, with latitude and longitude in decimal degrees
export const STORES = [
    { storeid: 'lyon', name: 'Lyon Part-Dieu', country: 'France', manager: 'Camille Durand', status: 3, openingdate: saturdayIn(-33), floorarea: 180, seats: 46, lat: 45.7606, lng: 4.8597 },
    { storeid: 'porto', name: 'Porto Ribeira', country: 'Portugal', manager: 'Inês Costa', status: 3, openingdate: saturdayIn(-13), floorarea: 140, seats: 38, lat: 41.1406, lng: -8.6132 },
    { storeid: 'krakow', name: 'Kraków Kazimierz', country: 'Poland', manager: 'Marta Nowak', status: 2, openingdate: saturdayIn(1), floorarea: 210, seats: 54, lat: 50.0517, lng: 19.945 },
    { storeid: 'ghent', name: 'Ghent Korenmarkt', country: 'Belgium', manager: 'Pieter Claes', status: 2, openingdate: saturdayIn(9), floorarea: 120, seats: 30, lat: 51.0545, lng: 3.7216 },
    { storeid: 'ljubljana', name: 'Ljubljana Stari trg', country: 'Slovenia', manager: 'Nika Kranjc', status: 2, openingdate: saturdayIn(15), floorarea: 110, seats: 28, lat: 46.0476, lng: 14.5068 },
    { storeid: 'bologna', name: 'Bologna Santo Stefano', country: 'Italy', manager: 'Giulia Romano', status: 1, openingdate: saturdayIn(21), floorarea: 160, seats: 42, lat: 44.4914, lng: 11.348 },
    { storeid: 'gothenburg', name: 'Gothenburg Haga', country: 'Sweden', manager: 'Erik Lindqvist', status: 1, openingdate: saturdayIn(27), floorarea: 195, seats: 50, lat: 57.6985, lng: 11.9555 },
    { storeid: 'dublin', name: 'Dublin Portobello', country: 'Ireland', manager: 'Aoife Byrne', status: 1, openingdate: saturdayIn(34), floorarea: 150, seats: 40, lat: 53.3302, lng: -6.2654 },
]

//each load's provider writes saved changes back into these rows
export const createStoresProvider = () => {
    const provider = new MemoryDataProvider({
        dataSource: STORES,
        //drawn until a view sets its own
        columns: VIEW_COLUMNS,
        metadata: { PrimaryIdAttribute: 'storeid', PrimaryNameAttribute: 'name', LogicalName: 'store', QuickFindColumns: ['name', 'manager', 'country'] },
    })
    //offers every store column to Edit columns
    provider.hooks.availableColumns.add(columns => columns.push(...COLUMNS))
    return provider
}
`,Ce=`import { DatasetControl, ILeaflet, IRibbonCommand, Map, useDataProvider, useDatasetControl, useEventEmitter, useMap, useMapModule, useMapRecords, useTheme } from '@talxis/base-controls'
import type { IDataProviderEventListeners } from '@talxis/base-controls/data'
import React from 'react'
import { DefaultButton, PrimaryButton, Stack, Text } from '@fluentui/react'
import { FIELD_MAPPING, VISITED } from './data'
import { loadTrip } from './views'
import { PinLegend } from './TripPin'
import { TRIP_COMPONENTS } from './TripPostcard'

//covers the control while the provider loads, such as for a search
const LoadingCover = () => {
    const control = useDatasetControl()
    const hide = React.useRef<() => void>()
    useEventEmitter<IDataProviderEventListeners>(useDataProvider(), 'onLoading', (isLoading: boolean) => {
        hide.current?.()
        hide.current = isLoading ? control.loading.show('Loading map data…') : undefined
    })
    return null
}

//the ribbon calls onLoad again on every selection, such as one made in a popup
const TripRibbon = () => {
    const provider = useDataProvider()

    const onLoad = (): IRibbonCommand[] => {
        const capitals = provider.getSelectedRecordIds()
            .map(id => provider.getRecordsMap()[id])
            .filter(capital => Number(capital.getValue('status')) !== VISITED)
        if (capitals.length === 0) {
            return []
        }
        const markVisited = async () => {
            capitals.forEach(capital => capital.setValue('status', VISITED))
            await provider.save(capitals)
            provider.setSelectedRecordIds([])
        }
        return [{ id: 'markVisited', label: \`Mark \${capitals.length} as visited\`, icon: { name: 'CheckMark' }, onExecute: markVisited }]
    }

    return <DatasetControl.Ribbon onLoad={onLoad} />
}

//flies Leaflet's own map from capital to capital, west to east
const Tour = () => {
    const map = useMap()
    const leaflet = useMapModule('library') as ILeaflet
    const stops = [...useMapRecords()].sort((a, b) => map.getPoint(a)!.longitude - map.getPoint(b)!.longitude)
    const [stop, setStop] = React.useState(-1)
    //a search or another view starts the tour over
    useEventEmitter<IDataProviderEventListeners>(useDataProvider(), 'onNewDataLoaded', () => setStop(-1))
    const capital = stops[stop]

    const next = () => {
        const nextStop = (stop + 1) % stops.length
        const { latitude, longitude } = map.getPoint(stops[nextStop])!
        leaflet.getInstance()?.flyTo([latitude, longitude], 11)
        setStop(nextStop)
    }

    const showAll = () => {
        setStop(-1)
        map.viewport.fit()
    }

    return <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 8 }}>
        <PrimaryButton text={capital ? 'Next capital' : 'Start the tour'} iconProps={{ iconName: 'Airplane' }} disabled={stops.length === 0} onClick={next} />
        <DefaultButton text='Show all' onClick={showAll} />
        {capital && <Text>{stop + 1} of {stops.length}: <b>{capital.getFormattedValue('name')}</b>, {capital.getFormattedValue('country')}</Text>}
    </Stack>
}

//map tiles do not follow the app's theme
const DARK_TILES = {
    tileUrl: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; <a href="https://www.esri.com">Esri</a>',
}

const TripMap = () => <Map.Leaflet.Root fieldMapping={FIELD_MAPPING} components={TRIP_COMPONENTS} {...(useTheme().isInverted ? DARK_TILES : {})}>
    <LoadingCover />
    {/* children draw under the map */}
    <Stack horizontal wrap horizontalAlign='space-between' verticalAlign='center' tokens={{ childrenGap: 8, padding: '8px 0 0' }}>
        <Tour />
        <PinLegend />
    </Stack>
</Map.Leaflet.Root>

//the map draws the provider loadTrip returns
export const GridExample = () => <DatasetControl.Root onLoad={loadTrip} height='600px' components={{ skeleton: { onRender: props => <Map.Ui.Skeleton {...props} /> } }}>
    <DatasetControl.Header>
        <DatasetControl.Header.Start>
            <DatasetControl.ViewSwitcher />
        </DatasetControl.Header.Start>
        <DatasetControl.Header.End>
            <TripRibbon />
            <DatasetControl.QuickFind />
        </DatasetControl.Header.End>
    </DatasetControl.Header>
    <DatasetControl.Body>
        {/* in place of the map while nothing matches */}
        <DatasetControl.EmptyState components={{ onRenderText: props => <DatasetControl.Ui.EmptyState.Text {...props} text='No capital matches. Clear the search or pick another view.' /> }}>
            <TripMap />
        </DatasetControl.EmptyState>
    </DatasetControl.Body>
</DatasetControl.Root>
`,ve=`import { Map, useDataProviderEvents, useMapRecord } from '@talxis/base-controls'
import { Icon, Stack, Text } from '@fluentui/react'
import { REGIONS, VISITED } from './data'

//redraws when the selection or a value changes
export const useCapital = () => {
    const capital = useMapRecord()
    const provider = useDataProviderEvents(['onRecordsSelected', 'onRecordColumnValueChanged'])
    const id = capital.getRecordId()
    const selectedIds = provider.getSelectedRecordIds()
    const isSelected = selectedIds.includes(id)
    const isVisited = Number(capital.getValue('status')) === VISITED
    const toggle = () => provider.setSelectedRecordIds(isSelected ? selectedIds.filter(selectedId => selectedId !== id) : [...selectedIds, id])
    return { capital, isSelected, isVisited, toggle }
}

const getRegionColor = (region: unknown) => REGIONS.find(candidate => candidate.Value === Number(region))?.Color

//dark while selected, otherwise in the colour of the capital's region
const TripPin = (props: React.ComponentProps<typeof Map.Ui.Marker.Pin>) => {
    const { capital, isSelected } = useCapital()
    return <Map.Ui.Marker.Pin {...props} color={isSelected ? '#323130' : getRegionColor(capital.getValue('region'))} />
}

//a tick in place of the dot once the capital is visited
const TripDot = (props: React.HTMLAttributes<HTMLDivElement>) => useCapital().isVisited
    //turned back upright inside the turned teardrop
    ? <Icon iconName='CheckMark' style={{ color: 'white', fontSize: 14, fontWeight: 600, transform: 'rotate(45deg)' }} />
    : <div {...props} />

//the capital's name shows on hover
const TripMarker = (props: React.HTMLAttributes<HTMLDivElement>) => <div {...props} title={useMapRecord().getFormattedValue('name') ?? undefined} />

//the pin's slots, for components.marker.pin
export const TRIP_PINS: React.ComponentProps<typeof Map.Ui.Marker>['components'] = {
    onRender: props => <TripMarker {...props} />,
    onRenderPin: props => <TripPin {...props} />,
    onRenderDot: props => <TripDot {...props} />,
}

export const PinLegend = () => <Stack horizontal wrap verticalAlign='center' tokens={{ childrenGap: 16 }}>
    {REGIONS.map(region => <Text key={region.Value} variant='small'>
        <Icon iconName='CircleFill' style={{ color: region.Color }} /> {region.Label}
    </Text>)}
    <Text variant='small'><Icon iconName='CheckMark' /> Visited</Text>
</Stack>
`,we=`import { ILeafletComponents, Map, Field, useMapRecords, usePcfContext } from '@talxis/base-controls'
import { Link } from '@fluentui/react'
import { TRIP_PINS, useCapital } from './TripPin'

//the postcard: the trip status as its tag, the population next to the largest capital's
const TripPostcard = () => {
    const { capital, isSelected, toggle } = useCapital()
    const { formatting } = usePcfContext()
    const largest = useMapRecords().reduce((a, b) => Number(a.getValue('population')) >= Number(b.getValue('population')) ? a : b, capital)
    const share = Number(capital.getValue('population')) / Number(largest.getValue('population')) * 100

    return <>
        <Map.Popup.Header statusColumnName='status' />
        <Map.Ui.Popup.Body>
            <Map.Popup.FieldList>
                <Map.Popup.Field columnName='country' iconName='Flag' />
                {/* Field.Value: Map.Popup.Field would format 1958 as 1,958 */}
                <Field.Value label='In the EU since' iconName='Calendar'>{capital.getValue('euSince')}</Field.Value>
                <Map.Popup.Field columnName='population' iconName='People' />
                <Field.Progress percent={share} text={\`\${formatting.formatPercent(share / 100, 0)} of \${largest.getFormattedValue('name')}\`} />
            </Map.Popup.FieldList>
        </Map.Ui.Popup.Body>
        <Map.Ui.Popup.Footer>
            <Map.Ui.Popup.Footer.End>
                <Link onClick={toggle}>{isSelected ? 'Deselect' : 'Select'}</Link>
            </Map.Ui.Popup.Footer.End>
        </Map.Ui.Popup.Footer>
    </>
}

export const TRIP_COMPONENTS: ILeafletComponents = {
    marker: {
        pin: TRIP_PINS,
        popup: { onRender: () => <TripPostcard /> },
    },
}
`,De=`import { DataTypes, GetDataEvent, IRetrievedData, MemoryDataProvider } from '@talxis/base-controls/data'

//the columns a pin's position is read from
export const FIELD_MAPPING = { latitude: 'lat', longitude: 'lng' }

//an option set, with a colour for each option
export const REGIONS = [
    { Value: 1, Label: 'Northern Europe', Color: '#4f6bed' },
    { Value: 2, Label: 'Western Europe', Color: '#038387' },
    { Value: 3, Label: 'Southern Europe', Color: '#ca5010' },
    { Value: 4, Label: 'Eastern Europe', Color: '#8764b8' },
]

export const WISHLIST = 1
export const VISITED = 2

//the trip status, another option set
export const STATUSES = [
    { Value: WISHLIST, Label: 'Wishlist', Color: '#0078d4' },
    { Value: VISITED, Label: 'Visited', Color: '#107c10' },
]

export const COLUMNS = [
    { name: 'name', displayName: 'Capital', dataType: DataTypes.SingleLineText, isPrimary: true },
    { name: 'country', displayName: 'Country', dataType: DataTypes.SingleLineText },
    { name: 'lat', displayName: 'Latitude', dataType: DataTypes.Decimal },
    { name: 'lng', displayName: 'Longitude', dataType: DataTypes.Decimal },
    { name: 'population', displayName: 'Population', dataType: DataTypes.WholeNone },
    { name: 'euSince', displayName: 'EU member since', dataType: DataTypes.WholeNone },
    { name: 'region', displayName: 'Region', dataType: DataTypes.OptionSet, metadata: { OptionSet: REGIONS } },
    { name: 'status', displayName: 'Trip', dataType: DataTypes.OptionSet, metadata: { OptionSet: STATUSES } },
]

//EU capitals, with latitude and longitude in decimal degrees
const CAPITALS = [
    { name: 'Amsterdam', country: 'Netherlands', lat: 52.3676, lng: 4.9041, population: 918000, euSince: 1958, region: 2, status: VISITED },
    { name: 'Athens', country: 'Greece', lat: 37.9838, lng: 23.7275, population: 643000, euSince: 1981, region: 3, status: WISHLIST },
    { name: 'Berlin', country: 'Germany', lat: 52.52, lng: 13.405, population: 3755000, euSince: 1958, region: 2, status: VISITED },
    { name: 'Bratislava', country: 'Slovakia', lat: 48.1486, lng: 17.1077, population: 475000, euSince: 2004, region: 4, status: VISITED },
    { name: 'Brussels', country: 'Belgium', lat: 50.8503, lng: 4.3517, population: 1222000, euSince: 1958, region: 2, status: WISHLIST },
    { name: 'Bucharest', country: 'Romania', lat: 44.4268, lng: 26.1025, population: 1716000, euSince: 2007, region: 4, status: WISHLIST },
    { name: 'Budapest', country: 'Hungary', lat: 47.4979, lng: 19.0402, population: 1706000, euSince: 2004, region: 4, status: VISITED },
    { name: 'Copenhagen', country: 'Denmark', lat: 55.6761, lng: 12.5683, population: 660000, euSince: 1973, region: 1, status: WISHLIST },
    { name: 'Dublin', country: 'Ireland', lat: 53.3498, lng: -6.2603, population: 592000, euSince: 1973, region: 1, status: WISHLIST },
    { name: 'Helsinki', country: 'Finland', lat: 60.1699, lng: 24.9384, population: 674000, euSince: 1995, region: 1, status: WISHLIST },
    { name: 'Lisbon', country: 'Portugal', lat: 38.7223, lng: -9.1393, population: 545000, euSince: 1986, region: 3, status: WISHLIST },
    { name: 'Ljubljana', country: 'Slovenia', lat: 46.0569, lng: 14.5058, population: 295000, euSince: 2004, region: 3, status: WISHLIST },
    { name: 'Luxembourg', country: 'Luxembourg', lat: 49.6116, lng: 6.1319, population: 134000, euSince: 1958, region: 2, status: WISHLIST },
    { name: 'Madrid', country: 'Spain', lat: 40.4168, lng: -3.7038, population: 3332000, euSince: 1986, region: 3, status: WISHLIST },
    { name: 'Nicosia', country: 'Cyprus', lat: 35.1856, lng: 33.3823, population: 330000, euSince: 2004, region: 3, status: WISHLIST },
    { name: 'Paris', country: 'France', lat: 48.8566, lng: 2.3522, population: 2103000, euSince: 1958, region: 2, status: VISITED },
    { name: 'Prague', country: 'Czechia', lat: 50.0755, lng: 14.4378, population: 1357000, euSince: 2004, region: 4, status: VISITED },
    { name: 'Riga', country: 'Latvia', lat: 56.9496, lng: 24.1052, population: 605000, euSince: 2004, region: 1, status: WISHLIST },
    { name: 'Rome', country: 'Italy', lat: 41.9028, lng: 12.4964, population: 2748000, euSince: 1958, region: 3, status: VISITED },
    { name: 'Sofia', country: 'Bulgaria', lat: 42.6977, lng: 23.3219, population: 1236000, euSince: 2007, region: 4, status: WISHLIST },
    { name: 'Stockholm', country: 'Sweden', lat: 59.3293, lng: 18.0686, population: 984000, euSince: 1995, region: 1, status: WISHLIST },
    { name: 'Tallinn', country: 'Estonia', lat: 59.437, lng: 24.7536, population: 454000, euSince: 2004, region: 1, status: WISHLIST },
    { name: 'Valletta', country: 'Malta', lat: 35.8989, lng: 14.5146, population: 6000, euSince: 2004, region: 3, status: WISHLIST },
    { name: 'Vienna', country: 'Austria', lat: 48.2082, lng: 16.3738, population: 2005000, euSince: 1995, region: 2, status: VISITED },
    { name: 'Vilnius', country: 'Lithuania', lat: 54.6872, lng: 25.2797, population: 588000, euSince: 2004, region: 1, status: WISHLIST },
    { name: 'Warsaw', country: 'Poland', lat: 52.2297, lng: 21.0122, population: 1863000, euSince: 2004, region: 4, status: WISHLIST },
    { name: 'Zagreb', country: 'Croatia', lat: 45.815, lng: 15.9819, population: 767000, euSince: 2013, region: 3, status: WISHLIST },
]

//stands in for a server: each load takes a second, so the placeholder and the cover show
class CapitalsServer extends MemoryDataProvider {
    public async getDataAsync(pageNumber: number, pageSize: number, previousPageNumber: number, event: GetDataEvent): Promise<IRetrievedData> {
        await new Promise(resolve => setTimeout(resolve, 1000))
        return super.getDataAsync(pageNumber, pageSize, previousPageNumber, event)
    }
}

//every provider shares the rows, so a saved change outlives a remount
export const createCitiesProvider = () => new CapitalsServer({
    dataSource: CAPITALS,
    metadata: { PrimaryIdAttribute: 'name', PrimaryNameAttribute: 'name', LogicalName: 'capital', QuickFindColumns: ['name', 'country'] },
    columns: COLUMNS,
})
`,Me=`import { IDatasetControlView, IDatasetControlViewDefinition, IDatasetControlViewsStore } from '@talxis/base-controls'
import { IDataProvider, Operators, Type } from '@talxis/base-controls/data'
import { COLUMNS, createCitiesProvider, VISITED, WISHLIST } from './data'

const getColumn = (name: string) => COLUMNS.find(column => column.name === name)!
//loaded for the pins and the postcard, never shown
const READ_BY_THE_MAP = ['lat', 'lng', 'status', 'region', 'population', 'euSince'].map(name => ({ ...getColumn(name), isHidden: true }))
const columns = [getColumn('name'), getColumn('country'), ...READ_BY_THE_MAP]

const filterByStatus = (provider: IDataProvider, status: number) => {
    provider.setFiltering({ filterOperator: Type.And.Value, conditions: [{ attributeName: 'status', conditionOperator: Operators.Equal.Value, value: String(status) }] })
    return { columns }
}

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All capitals' },
    { id: 'wishlist', name: 'Wishlist' },
    { id: 'visited', name: 'Visited' },
]

const resolveView: Record<string, (provider: IDataProvider) => IDatasetControlViewDefinition> = {
    all: () => ({ columns }),
    wishlist: provider => filterByStatus(provider, WISHLIST),
    visited: provider => filterByStatus(provider, VISITED),
}

export const loadTrip = async (): Promise<IDatasetControlViewsStore> => ({
    provider: createCitiesProvider(),
    getViews: async () => VIEWS,
    getView: async (viewId, provider) => resolveView[viewId](provider),
})
`,Ee=["GridExample.tsx","account.ts","AccountRibbon.tsx"],Ne=["GridExample.tsx","items.ts"],Le=["GridExample.tsx","office.ts","people.ts","tags.ts","checklists.ts","dependencies.ts","calendar.ts"],Fe=["GridExample.tsx","deals.ts","dealData.ts","pipeline.ts","atAGlance.tsx","readOnlyList.ts","spreadsheet.tsx","pipelineReview.tsx","closingDeals.ts","features.tsx","types.ts"],_e=["GridExample.tsx","StoreOpenings.tsx","stores.ts","StoresRibbon.tsx","StoreForm.tsx","StoreMap.tsx","OpeningPlan.tsx","plans.ts"],xe=["GridExample.tsx","TripPostcard.tsx","TripPin.tsx","views.ts","data.ts"],Pe=e=>E({root:{marginBottom:12,borderBottom:`1px solid ${e.semanticColors.bodyDivider}`},hint:{display:"block",marginTop:4,color:e.semanticColors.bodyText}}),C=0,Re=e=>{const a=e.isEnterprise?`${e.label} (Enterprise)`:e.label;if(e.options){const o=[{Value:C,Label:"Off",Color:""},...e.options.map((s,l)=>({Value:l+1,Label:s.label,Color:""}))];return{name:e.key,displayName:a,dataType:h.OptionSet,metadata:{...T(h.OptionSet),OptionSet:o}}}return{name:e.key,displayName:a,dataType:h.TwoOptions,metadata:{...T(h.TwoOptions),OptionSet:[{Value:0,Label:"Off",Color:""},{Value:1,Label:"On",Color:""}]}}},Ae=(e,a)=>e.options?e.options.findIndex(o=>o.key===a)+1:!!a,Oe=(e,a)=>e.options?e.options[Number(a??C)-1]?.key??!1:a===!0||Number(a)===1,Ve=(e,a,o)=>{const s=e.flatMap(r=>r.features),l=[...new Set([...s.map(r=>r.key),...a.flatMap(r=>r.features)])];return Object.fromEntries(l.map(r=>{const u=o.features.includes(r),d=s.find(g=>g.key===r)?.options;return[r,u&&d?d[0].key:u]}))},Ge=e=>{const a=L(),o=m.useMemo(()=>Pe(a),[a]),[s,l]=m.useState(!1),[r,u]=m.useState("core"),d=e.groups.flatMap(t=>t.features),g=t=>Ve(e.groups,e.presets,t),v=t=>Object.entries(g(t)).every(([i,y])=>(e.values[i]??!1)===y),w=m.useMemo(()=>x({columns:d.map(Re),data:{id:"features",...Object.fromEntries(d.map(t=>[t.key,Ae(t,e.values[t.key])]))},metadata:{PrimaryIdAttribute:"id",PrimaryNameAttribute:"id"}}),[s]),D=(t,i)=>{const y=d.find(M=>M.key===t);y&&e.onChange({...e.values,[t]:Oe(y,i)})},f=t=>n.jsx(A,{label:t.title,layout:{lg:1},children:t.features.map(i=>n.jsx(O,{name:i.key,children:n.jsxs(V,{requiredLevel:i.isEnterprise?N.Recommended:void 0,children:[n.jsx(G,{}),n.jsx(_,{variant:"small",className:o.hint,children:i.isEnterprise?i.hint+" Needs an AG Grid Enterprise licence.":i.hint})]})},i.key))},t.title);return n.jsxs("div",{className:o.root,children:[n.jsx(U,{items:e.presets.map(t=>({key:t.key,text:t.label,title:t.description,iconProps:{iconName:t.iconName},canCheck:!0,checked:v(t),buttonStyles:{labelChecked:{fontWeight:600}},onClick:()=>e.onChange(g(t))})),farItems:[{key:"features",text:"Features & Modules",iconProps:{iconName:"Settings"},onClick:()=>l(!0)}]}),n.jsx(W,{isOpen:s,headerText:"Features & Modules",isLightDismiss:!0,type:H.medium,onDismiss:()=>l(!1),onRenderFooterContent:()=>n.jsx(F,{text:"Close",onClick:()=>l(!1)}),children:n.jsx(P,{onLoad:async()=>({record:w}),onFieldValueChanged:D,children:n.jsxs(R,{expandedTab:r,onTabChange:u,children:[n.jsx(b,{id:"core",label:"Core",children:n.jsx(I,{children:e.groups.filter(t=>t.isCore).map(f)})}),n.jsx(b,{id:"modules",label:"Modules",children:n.jsx(I,{children:e.groups.filter(t=>!t.isCore).map(f)})})]})})})]})},Ue=S.groups,We=S.presets,He=()=>{const[e,a]=m.useState(S.values);return{previewProps:{features:e},renderAbovePreview:()=>n.jsx(Ge,{groups:Ue,presets:We,values:e,onChange:a})}},je=Object.assign({"./account-form/app/AccountRibbon.tsx":K,"./account-form/app/GridExample.tsx":z,"./account-form/app/account.ts":q,"./launch-checklist/app/GridExample.tsx":Q,"./launch-checklist/app/items.ts":$,"./office-move/app/GridExample.tsx":J,"./office-move/app/calendar.ts":X,"./office-move/app/checklists.ts":Z,"./office-move/app/dependencies.ts":ee,"./office-move/app/office.ts":te,"./office-move/app/people.ts":ae,"./office-move/app/tags.ts":ne,"./sales-pipeline/app/GridExample.tsx":oe,"./sales-pipeline/app/atAGlance.tsx":re,"./sales-pipeline/app/closingDeals.ts":se,"./sales-pipeline/app/dealData.ts":ie,"./sales-pipeline/app/deals.ts":le,"./sales-pipeline/app/features.tsx":de,"./sales-pipeline/app/pipeline.ts":ce,"./sales-pipeline/app/pipelineReview.tsx":pe,"./sales-pipeline/app/readOnlyList.ts":me,"./sales-pipeline/app/spreadsheet.tsx":ue,"./sales-pipeline/app/types.ts":ge,"./store-openings/app/GridExample.tsx":ye,"./store-openings/app/OpeningPlan.tsx":he,"./store-openings/app/StoreForm.tsx":Se,"./store-openings/app/StoreMap.tsx":ke,"./store-openings/app/StoreOpenings.tsx":fe,"./store-openings/app/StoresRibbon.tsx":Te,"./store-openings/app/plans.ts":be,"./store-openings/app/stores.ts":Ie,"./trip-planner/app/GridExample.tsx":Ce,"./trip-planner/app/TripPin.tsx":ve,"./trip-planner/app/TripPostcard.tsx":we,"./trip-planner/app/data.ts":De,"./trip-planner/app/views.ts":Me}),Be=Object.assign({"./account-form/order.json":Ee,"./launch-checklist/order.json":Ne,"./office-move/order.json":Le,"./sales-pipeline/order.json":Fe,"./store-openings/order.json":_e,"./trip-planner/order.json":xe}),c=(e,a)=>Be[`./${e}/order.json`].map(o=>{const s=je[`./${e}/app/${o}`]??void 0;if(s===void 0)throw new Error(`The demo ${e} has no file ${o}.`);return{name:o,code:s}}),p=e=>({...e,id:k(`${e.group}/${e.title}`,e.title)}),Ye=[p({group:"Example apps",title:"Store openings",pitch:"A coffee chain's new stores: a grid, a map, a form in a panel and a Gantt plan.",tagline:"Grid, form, map and Gantt",iconName:"Shop",features:["Views","Inline editing","Totals","Ribbon commands","Form in a panel","Gantt chart","Map view"],builtWith:["DatasetControl","Grid.ClientSide","DatasetControl.Ribbon","Map.Leaflet","Form","TaskGrid.DatasetControl","TaskGrid","TaskGantt"],files:c("store-openings"),demo:{highlights:[{target:"text:1,265",label:"Live total"}],steps:[{say:"A coffee chain is opening eight stores. Kraków gets a bigger site: edit its floor area.",do:"doubleClick",target:"cell:Kraków Kazimierz/floorarea",pause:400},{say:"A coffee chain is opening eight stores. Kraków gets a bigger site: edit its floor area.",do:"type",text:"260",pause:300},{say:"A coffee chain is opening eight stores. Kraków gets a bigger site: edit its floor area.",do:"press",text:"Enter",pause:700},{say:"Save it, and the total under the grid follows.",do:"click",target:"text:Save",pause:1800},{say:"Editing picked Kraków. Tick Ghent too: the ribbon offers a command for both.",do:"click",target:"cell:Ghent Korenmarkt/__checkbox__virtual",pause:1200},{say:"Mark both as open: their status turns green.",do:"click",target:"text:Mark 2 as open",pause:2e3},{say:"Bologna is next in line. Click it: its form opens with the opening plan.",do:"click",target:"text:Bologna Santo Stefano",pause:3e3},{say:"The coffee machines arrive late: drag their bar, and the task saves.",do:"drag",target:'.gantt_task_line[data-task-id="bologna-machines"]',by:{x:60,y:0},pause:2e3},{say:"Close the form and see every store on the map.",do:"press",text:"Escape",pause:600},{say:"Close the form and see every store on the map.",do:"click",target:"text:All stores",pause:500},{say:"Close the form and see every store on the map.",do:"click",target:"text:On the map",pause:2200},{say:"The map draws the same records: Kraków's pin already says Open, with its bigger floor area.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(3)",pause:2800},{say:"Click the pin again to close its details.",do:"click",target:".leaflet-marker-pane > .leaflet-marker-icon:nth-child(3)",pause:800}]},suggestions:['Add a "Budget" currency column with a total under it',"Colour the rows of stores opening in the next 30 days",'Add a view "Opening soon" with the stores that open in the next three months',`Add a view "By country" that groups the stores by country, with each country's floor area summed`],knowledge:["dataset-control","grid","map","form","data-providers"]}),p({group:"Example apps",title:"Sales pipeline",pitch:"An editable deals grid on AG Grid. Switch features on and off to see what each adds.",tagline:"Editable grid with modules",iconName:"Financial",features:["Auto-save","Grouping","Totals","Cell ranges","Colour rules","Row commands","Grid modules"],builtWith:["DatasetControl","Grid.ClientSide","createEditingModule","createGroupingModule","createAggregationModule","IGridModule","cells.hooks","locks.hooks.row","Form"],files:c("sales-pipeline"),dataset:"deals",appProps:{features:S.values},demo:{steps:[{say:"Hover an overdue deal: its close date offers commands.",do:"hover",target:"cell:Fabrikam: Support renewal/closedate",pause:900},{say:"Push it a week: the date moves and the red goes.",do:"click",target:"text:Push a week",pause:2200},{say:"Give a deal a 25% discount.",do:"doubleClick",target:"cell:Contoso: CRM rollout/discount",pause:400},{say:"Give a deal a 25% discount.",do:"type",text:"25",pause:300},{say:"Give a deal a 25% discount.",do:"press",text:"Enter",pause:1800},{say:"The CRM refuses it: the red icon says why.",do:"click",target:"cell:Contoso: CRM rollout/__checkbox__virtual",pause:2800},{say:"The CRM refuses it: the red icon says why.",do:"click",target:"text:Dismiss",pause:600},{say:"Make it 20% instead: the CRM accepts it and the red icon goes.",do:"doubleClick",target:"cell:Contoso: CRM rollout/discount",pause:400},{say:"Make it 20% instead: the CRM accepts it and the red icon goes.",do:"type",text:"20",pause:300},{say:"Make it 20% instead: the CRM accepts it and the red icon goes.",do:"press",text:"Enter",pause:2e3},{say:"Total the deal values from the Value menu.",do:"click",target:"header:value",pause:500},{say:"Total the deal values from the Value menu.",do:"click",target:"text:Sum",pause:1800},{say:"Group by stage: each stage gets its own total.",do:"click",target:"header:stage",pause:500},{say:"Group by stage: each stage gets its own total.",do:"click",target:"text:Group",pause:2500},{say:"A quick view in the Close date menu keeps only overdue deals.",do:"click",target:"header:closedate",pause:500},{say:"A quick view in the Close date menu keeps only overdue deals.",do:"click",target:"text:Overdue",pause:3e3}]},useRunnerExtras:He,suggestions:['Add a "Weighted value" column, Value times Probability, with a total under it',"Lock deals whose close date is more than 30 days overdue","Draw Probability as a small progress bar in its cells"],knowledge:["grid","dataset-control","data-providers","extension-model"]}),p({group:"Example apps",title:"Office move plan",pitch:"A project plan: a task tree beside a Gantt chart, with people, tags and holidays.",tagline:"Task tree beside a Gantt",iconName:"Timeline",features:["Task tree","Gantt chart","Drag bars","Dependencies","Milestones","People and tags","Checklists"],builtWith:["TaskGrid.DatasetControl","TaskGrid","TaskGantt","MemoryTaskStore","createMemoryLookupManyModule","createMemoryDependenciesModule","createMemoryMarkersModule","createMemoryNonWorkingDaysModule"],files:c("office-move"),demo:{highlights:[{target:'.gantt_task_line[data-task-id="network"]',label:"Drag to reschedule"}],steps:[{say:"An office move over fifteen weeks. Hover a bar: owner, status, progress and dates.",do:"hover",target:'.gantt_task_line[data-task-id="network"] .gantt_task_content',pause:2500},{say:"The network slips a few days: drag it, and the arrows into Move in follow.",do:"drag",target:'.gantt_task_line[data-task-id="network"] .gantt_task_content',by:{x:50,y:0},pause:2200},{say:"Click the catering bar: the grid picks its row, with its people and tags.",do:"click",target:'.gantt_task_line[data-task-id="catering"] .gantt_task_content',pause:2200},{say:"Someone has to water the office. Add a task: click New and type its name.",do:"click",target:"text:New",pause:800},{say:"Someone has to water the office. Add a task: click New and type its name.",do:"type",text:"Order the plants",pause:300},{say:"Someone has to water the office. Add a task: click New and type its name.",do:"press",text:"Enter",pause:1800},{say:"The same plan as a flat list shows each task's checklist.",do:"click",target:"text:Whole plan",pause:500},{say:"The same plan as a flat list shows each task's checklist.",do:"click",target:"text:Every task",pause:2500},{say:"Hide the closed tasks to see only the work left.",do:"click",target:"text:Settings",pause:700},{say:"Hide the closed tasks to see only the work left.",do:"click",target:"text:Hide inactive tasks",pause:2500}]},suggestions:['Add a "Budget" column to the tasks','Add a milestone "Keys handed over" two weeks before the move',"Colour each Gantt bar in the colour of its status",'Add a right-click menu on the bars with "Add a subtask"'],knowledge:["task-grid","gantt","dataset-control","data-providers","extension-model"]}),p({group:"Example apps",title:"Trip planner",pitch:"Europe's capitals on a map, with coloured pins, postcards, a ribbon command and a tour.",tagline:"Records as pins on a map",iconName:"MapPin",features:["Map","Pins in colour","Popups of your own","Ribbon command","Views","Search","Fly-to tour"],builtWith:["DatasetControl","Map.Leaflet","Map.Ui.Marker.Pin","Map.Popup","useMapRecord","useMap","useMapModule","DatasetControl.Ribbon","DatasetControl.EmptyState"],files:c("trip-planner"),demo:{steps:[{say:"A trip around Europe's capitals. Lisbon is on the wishlist: open its postcard.",do:"click",target:'[title="Lisbon"]',pause:2200},{say:"Pick it from the postcard.",do:"click",target:"text:Select",pause:900},{say:"Back from Lisbon: the ribbon marks it visited, and its pin gets a tick.",do:"click",target:"text:Mark 1 as visited",pause:2500},{say:"Now only the wishlist: the visited pins step aside.",do:"click",target:"text:All capitals",pause:600},{say:"Now only the wishlist: the visited pins step aside.",do:"click",target:"text:Wishlist",pause:3e3},{say:"Where next? Fly from capital to capital, west to east.",do:"click",target:"text:Start the tour",pause:3e3},{say:"Where next? Fly from capital to capital, west to east.",do:"click",target:"text:Next capital",pause:3e3},{say:"Oslo is not on the list: the map says so rather than going blank.",do:"click",target:'input[placeholder*="Search"]',pause:300},{say:"Oslo is not on the list: the map says so rather than going blank.",do:"type",text:"Oslo",pause:300},{say:"Oslo is not on the list: the map says so rather than going blank.",do:"press",text:"Enter",pause:3e3}]},suggestions:["Draw each capital's pin bigger the larger its population is",'Add a "Distance from Prague" line to every postcard',"Show the capitals in a grid under the map"],knowledge:["map","dataset-control","ribbon","data-providers","extension-model"]}),p({group:"Example apps",title:"Account form",pitch:"A customer record in tabs and sections, with validation and a save your server can refuse.",tagline:"Record form with validation",iconName:"ContactCard",features:["Tabs and sections","Field controls","Validation","Change tracking","Server errors","Messages"],builtWith:["Form","Form.Tabs","Form.Section","Form.Field","Form.Ribbon","Form.Ui.Ribbon.CommandBar","Form.Notifications","createMemoryRecord"],files:c("account-form"),demo:{steps:[{say:"Contoso has moved to Brno. Change the city.",do:"click",target:'[data-id="cell-address1_city"] input',pause:300},{say:"Contoso has moved to Brno. Change the city.",do:"type",text:"Brno",pause:300},{say:"Their new phone number comes without the country code.",do:"click",target:'[data-id="cell-telephone1"] input',pause:300},{say:"Their new phone number comes without the country code.",do:"type",text:"777 123 456",pause:300},{say:"Their new phone number comes without the country code.",do:"click",target:'[data-id="cell-creditlimit"] input',pause:1200},{say:"The phone check flags it, and Save stops to say what is wrong.",do:"click",target:"text:Save",pause:2500},{say:"Fix the phone, and raise the credit limit to 60,000.",do:"click",target:'[data-id="cell-telephone1"] input',pause:300},{say:"Fix the phone, and raise the credit limit to 60,000.",do:"type",text:"+420 777 123 456",pause:300},{say:"Fix the phone, and raise the credit limit to 60,000.",do:"click",target:'[data-id="cell-creditlimit"] input',pause:300},{say:"Fix the phone, and raise the credit limit to 60,000.",do:"type",text:"60000",pause:300},{say:"This time the form is happy, but the server refuses the save.",do:"click",target:"text:Save",pause:2200},{say:"The message says why: over 50,000 needs finance to approve it.",do:"click",target:"text:Select to view them",pause:3e3},{say:"Settle for 50,000 and save again: it goes through.",do:"click",target:'[data-id="cell-creditlimit"] input',pause:300},{say:"Settle for 50,000 and save again: it goes through.",do:"type",text:"50000",pause:300},{say:"Settle for 50,000 and save again: it goes through.",do:"click",target:"text:Save",pause:3e3}]},suggestions:["Add a Contacts tab with a grid of the people who work at Contoso","Lock the credit limit while the relationship is Prospect",'Ask "Save Contoso?" in a dialog before every save'],knowledge:["form","data-providers","setup"]}),p({group:"Example apps",title:"Launch checklist",pitch:"A to-do list over any provider: tick, rename, reorder, add and delete.",tagline:"To-do list over any data",iconName:"CheckList",features:["Tick off","Rename in place","Drag to reorder","Add and delete","Overdue in red"],builtWith:["DatasetControl","Checklist","sortChecklistProvider","cells.hooks.theme"],files:c("launch-checklist"),dataset:"launchPlan",demo:{steps:[{say:"Launch week. The first version is overdue: ship it and its date stops being red.",do:"click",target:"cell:Ship the first version/completed",pause:1800},{say:"Nobody owns the release notes. Ben takes them.",do:"doubleClick",target:"cell:Write the release notes/owner",pause:400},{say:"Nobody owns the release notes. Ben takes them.",do:"type",text:"Ben Carter",pause:300},{say:"Nobody owns the release notes. Ben takes them.",do:"press",text:"Enter",pause:1500},{say:"The demo video matters more now: make it High.",do:"doubleClick",target:"cell:Record the demo video/priority",pause:800},{say:"The demo video matters more now: make it High.",do:"click",target:'[role=option][title="High"]',pause:1500},{say:"The notes link to the video, so record it first: drag it above them.",do:"drag",target:"cell:Record the demo video/name",by:{x:0,y:-46},pause:1800},{say:"One job is missing. Add it in the last row.",do:"click",target:"text:Add an item...",pause:500},{say:"One job is missing. Add it in the last row.",do:"type",text:"Thank the beta testers",pause:300},{say:"One job is missing. Add it in the last row.",do:"press",text:"Enter",pause:1500},{say:"Every change is already saved: there is no Save button to forget.",do:"show",target:"cell:Thank the beta testers/name",pause:2500}]},suggestions:["Add a progress bar above the list with the share of done items","Lock the names of finished items so they cannot be renamed",'Add an "Assign to me" command to items without an owner',"Show the total estimate under the list"],knowledge:["checklist","dataset-control","data-providers"]})],at=Ye,nt=k("Playground","Playground"),ot=k("Build with AI","Build with AI");export{Ye as A,ot as B,at as D,S as F,nt as P};
