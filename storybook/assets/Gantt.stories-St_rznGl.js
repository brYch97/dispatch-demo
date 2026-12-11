import{j as e}from"./main.esm-ttAXALcP.js";import{G as n}from"./GridExampleRunner-q3tHG1Oy.js";import"./monacoEditor-luECOzfm.js";import"./useTheme-DuvqRX2x.js";import"./Dropdown-BIl7MFIf.js";import"./Panel-yB5IZdOJ.js";import"./GridLivePreview-DqcZ9BwK.js";import"./MemoryTaskStore-c0be2qAR.js";import"./Grid-BvZxkdVF.js";import"./RuntimeHost-BNM_BiQE.js";import"./createCellSelectionModule-CHlVdZZU.js";import"./index.esm-BHtR6YRZ.js";import"./createMemoryRecord-CEFCplBW.js";import"./createRowSelectionModule-CWA467yz.js";import"./Ribbon-DUqF1tbB.js";import"./metadata-CAOWr1zb.js";import"./tickets-DwbE9iYb.js";import"./QuickFindAdapter-DCZSwKTG.js";import"./XrmForm-HB1aE10s.js";import"./Stack-BhbBzBGI.js";import"./theming-BK3OqsiH.js";const d=t=>`const fieldMapping: IFieldMapping = {
    parentId: 'parentid',
    subject: 'subject',
    stackRank: 'stackrank',
    stateCode: 'statecode',
    startDate: 'scheduledstart',
    endDate: 'scheduledend',
    duration: 'scheduleddurationminutes',
    percentComplete: 'percentcomplete',
}

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All tasks' },
    { id: 'planning', name: 'Planning' },
    { id: 'flat', name: 'Every task on its own' },
]

//the task grid reads isFlatList from a view's data
const resolveView: Record<string, (provider: ITaskDataProvider) => IDatasetControlViewDefinition<ITaskViewData>> = {
    all: provider => {
        provider.setQuickFindColumns(['subject', 'assignedto', 'tags', 'teams'])
        return { columns: ${t.getColumns}('subject', 'description', 'statuscode', 'priority', 'scheduledstart', 'scheduledend', 'scheduleddurationminutes', 'percentcomplete').concat(LOOKUP_MANY_VIEW_COLUMNS, CHECKLIST_COLUMN, DEPENDENCY_COLUMNS) }
    },
    planning: provider => {
        provider.setSorting([{ name: 'scheduledstart', sortDirection: 0 }])
        return { columns: ${t.getColumns}('subject', 'scheduledstart', 'scheduledend', 'scheduleddurationminutes', 'estimatedeffort', 'actualeffort') }
    },
    flat: provider => {
        provider.setQuickFindColumns(['subject', 'description', 'assignedto'])
        return { columns: ${t.getColumns}('subject', 'statuscode').concat(LOOKUP_MANY_VIEW_COLUMNS.filter(column => column.name === 'assignedto')), data: { isFlatList: true } }
    },
}

const ONE_DATE_TASKS = [
    { subject: 'Kick-off workshop', scheduledstart: '2025-09-15' },
    { subject: 'Security audit due', scheduledend: '2025-12-19' },
    { subject: 'Customer advisory board', scheduledstart: '2026-02-09' },
    { subject: 'Vendor contract renewal', scheduledend: '2026-03-31' },
]

//parents with one date of their own over subtasks that span weeks
const ONE_DATE_PARENTS = [
    { subject: 'Partner onboarding', dates: { scheduledstart: '2025-11-10' }, subtasks: [
        { subject: 'Sign NDAs', scheduledstart: '2025-11-10', scheduledend: '2025-11-14' },
        { subject: 'Training sessions', scheduledstart: '2025-11-17', scheduledend: '2025-12-05' },
    ] },
    { subject: 'Data center migration', dates: { scheduledend: '2026-03-20' }, subtasks: [
        { subject: 'Inventory servers', scheduledstart: '2026-01-05', scheduledend: '2026-01-23' },
        { subject: 'Move racks', scheduledstart: '2026-02-02', scheduledend: '2026-03-13' },
    ] },
    { subject: 'Office opening', dates: { scheduledstart: '2026-04-15', scheduledend: '2026-04-15' }, subtasks: [
        { subject: 'Furniture delivery', scheduledstart: '2026-04-01', scheduledend: '2026-04-08' },
        { subject: 'IT setup', scheduledstart: '2026-04-09', scheduledend: '2026-04-14' },
    ] },
]

const newTask = (id: string, parentid: IRawRecord['parentid'], stackrank: string, fields: IRawRecord): IRawRecord => ({
    [TASK_METADATA.PrimaryIdAttribute]: id,
    parentid,
    stackrank,
    statecode: 0,
    statuscode: 1,
    percentcomplete: 0,
    ...fields,
})

//each one-date task goes right after an even epic, each one-date parent after an odd one
const withOneDateTasks = (tasks: IRawRecord[]): IRawRecord[] => {
    const epics = tasks.filter(task => !task.parentid)
    const oneDateTasks = ONE_DATE_TASKS.map((task, index) => newTask('99000000-0000-0000-0000-00000000000' + index, null, epics[index * 2].stackrank + 'i', task))
    const oneDateParents = ONE_DATE_PARENTS.flatMap(({ subject, dates, subtasks }, index) => {
        const parentId = '98000000-0000-0000-0000-0000000000' + index + '0'
        const parentReference = [{ id: { guid: parentId }, etn: TASK_METADATA.LogicalName, name: subject }]
        return [
            newTask(parentId, null, epics[index * 2 + 1].stackrank + 'i', { subject, ...dates }),
            ...subtasks.map((subtask, subtaskIndex) => newTask('98000000-0000-0000-0000-0000000000' + index + (subtaskIndex + 1), parentReference, epics[subtaskIndex].stackrank, subtask)),
        ]
    })
    return tasks.concat(oneDateTasks, oneDateParents)
}

const betaCutoffStyles = mergeStyleSets({
    chip: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        marginBottom: 3,
        padding: '2px 4px 2px 3px',
        borderRadius: 999,
        color: '#ffffff',
        fontSize: 12,
        fontWeight: FontWeights.semibold,
        whiteSpace: 'nowrap',
        background: 'linear-gradient(135deg, #a07bd6, #5c2e91)',
        boxShadow: '0 2px 8px rgba(92, 46, 145, 0.35)',
    },
    icon: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 18,
        height: 18,
        borderRadius: '50%',
        fontSize: 10,
        background: 'rgba(255, 255, 255, 0.22)',
    },
    countdown: {
        padding: '0 7px',
        borderRadius: 999,
        fontSize: 11,
        lineHeight: '16px',
        color: '#5c2e91',
        background: 'rgba(255, 255, 255, 0.92)',
    },
    line: {
        backgroundImage: 'repeating-linear-gradient(to bottom, #8764b8 0 6px, transparent 6px 11px)',
    },
})

//dense clusters, same-day pairs and long labels to show how chips share the scale
const MARKER_ROWS = [
    { id: 'betaCutoff', text: 'Beta cutoff', date: '2025-12-01', color: '#8764b8' },
    { id: 'designFreeze', text: 'Design freeze', date: '2025-10-03', color: '#0078d4' },
    { id: 'apiContract', text: 'API contract signed', date: '2025-10-06', color: '#038387' },
    { id: 'sprint1', text: 'Sprint 1 review', date: '2025-10-10', color: '#498205' },
    { id: 'sprint1Retro', text: 'Sprint 1 retro', date: '2025-10-10', color: '#8e562e' },
    { id: 'securityReview', text: 'Security review', date: '2025-10-13', color: '#c239b3' },
    { id: 'contentMigration', text: 'Content migration starts', date: '2025-10-20', color: '#d13438' },
    { id: 'sprint2', text: 'Sprint 2 review', date: '2025-10-24', color: '#498205' },
    { id: 'accessibilityAudit', text: 'Accessibility audit', date: '2025-11-03', color: '#0078d4' },
    { id: 'loadTest', text: 'Load test', date: '2025-11-04', color: '#ca5010' },
    { id: 'penTest', text: 'Penetration test', date: '2025-11-05', color: '#d13438' },
    { id: 'sprint3', text: 'Sprint 3 review', date: '2025-11-07', color: '#498205' },
    { id: 'stakeholderDemo', text: 'Stakeholder demo', date: '2025-11-20', color: '#8764b8' },
    { id: 'codeFreeze', text: 'Code freeze', date: '2025-11-28', color: '#038387' },
    { id: 'releaseCandidate', text: 'Release candidate 1', date: '2025-12-02', color: '#0078d4' },
    { id: 'uat', text: 'User acceptance testing', date: '2025-12-08', color: '#c239b3' },
    { id: 'goLive', text: 'Go-live', date: '2026-01-12', color: '#d13438' },
    { id: 'hypercare', text: 'Hypercare ends', date: '2026-01-26', color: '#8e562e' },
    { id: 'handover', text: 'Handover to support', date: '2026-01-30', color: '#498205' },
    { id: 'retro', text: 'Project retrospective', date: '2026-02-02', color: '#0078d4' },
    { id: 'planningNext', text: 'Next phase planning', date: '2026-11-30', color: '#038387' },
    { id: 'budgetReview', text: 'Budget review', date: '2026-12-01', color: '#ca5010' },
    { id: 'yearEnd', text: 'Year-end freeze', date: '2026-12-15', color: '#8764b8' },
]

const BetaCutoffChip = (props: React.ComponentProps<typeof TaskGantt.Markers.Ui.Chip.Label>) => {
    const { marker } = useMarker()
    if (marker.id !== 'betaCutoff') {
        return <TaskGantt.Markers.Ui.Chip.Label {...props} />
    }
    const days = marker.date.startOf('day').diff(dayjs().startOf('day'), 'day')
    const countdown = days === 0 ? 'today' : days > 0 ? 'in ' + days + 'd' : Math.abs(days) + 'd ago'
    return <TooltipHost hostClassName={props.className} content={props.title}>
        <div ref={props.measureRef} className={betaCutoffStyles.chip}>
            <span className={betaCutoffStyles.icon}><Icon iconName='Rocket' /></span>
            {marker.text}
            <span className={betaCutoffStyles.countdown}>{countdown}</span>
        </div>
    </TooltipHost>
}

const weekOfYear = (date: Date) => {
    const thursday = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()))
    thursday.setUTCDate(thursday.getUTCDate() + 4 - (thursday.getUTCDay() || 7))
    return Math.ceil(((+thursday - Date.UTC(thursday.getUTCFullYear(), 0, 1)) / 86400000 + 1) / 7)
}

//fiscal quarters from July and week numbers, through the zoom's scale label hook
const fiscalScaleModule = {
    name: 'fiscalScale',
    onLoad: (gantt: any) => {
        gantt.zooming.hooks.scaleLabel.add((result: { label: string }, cell: { date: Date, unit: string, row: number }) => {
            if (cell.unit === 'quarter') {
                const fiscalYear = cell.date.getMonth() >= 6 ? cell.date.getFullYear() + 1 : cell.date.getFullYear()
                result.label = 'FY' + String(fiscalYear).slice(2) + ' Q' + (Math.floor(((cell.date.getMonth() + 6) % 12) / 3) + 1)
            }
            if (cell.unit === 'week' && cell.row === 1) {
                result.label = 'W' + weekOfYear(cell.date) + ' · ' + result.label
            }
        })
        return {}
    },
}

const BetaCutoffLine = (props: React.ComponentProps<typeof TaskGantt.Markers.Ui.Line.Stroke>) => {
    const { marker } = useMarker()
    if (marker.id !== 'betaCutoff') {
        return <TaskGantt.Markers.Ui.Line.Stroke {...props} />
    }
    return <div className={props.className + ' ' + betaCutoffStyles.line} />
}

const GridExample = () => {
    const taskTable = React.useMemo(() => new MemoryTable({ idKey: TASK_METADATA.PrimaryIdAttribute, rows: withOneDateTasks(${t.tasks}) }), [])
    const templates = React.useMemo(() => new MemoryTable({ idKey: 'id', rows: TEMPLATES }), [])
    const lookupManyValues = React.useMemo(() => new MemoryTable({ idKey: 'taskId', rows: LOOKUP_MANY_VALUES }), [])
    const checklistItems = React.useMemo(() => new MemoryTable({ idKey: 'id', rows: CHECKLIST_ITEMS }), [])
    const dependencies = React.useMemo(() => new MemoryTable({ idKey: 'id', rows: DEPENDENCIES }), [])
    const modules = React.useMemo(() => [
        createRowSelectionModule({ mode: 'multiple' }),
        createTaskEditingModule(),
        createSortingModule(),
        createFilteringModule(),
    ], [])
    const datasetControlModules = React.useMemo(() => [
        createLocalStorageUserQueriesModule<ITaskViewData>({ storageKey: '${t.storageKey}.userViews' }),
        createMemoryProjectModule({ projects: new MemoryTable({ idKey: 'id', rows: [{ id: 'website', name: 'Website Redesign', startDate: '2025-10-01', endDate: '2026-01-31' }] }), projectId: 'website' }),
        createTaskDraggingModule(),
        createMemoryCustomColumnsModule({
            columns: new MemoryTable<ICustomColumnRow>({ idKey: 'name', rows: [{ name: 'risk', displayName: 'Risk', dataType: 'OptionSet', options: ['Low', 'Medium', 'High'] }] }),
            values: new MemoryTable<ICustomColumnValuesRow>({ idKey: 'taskId' }),
            enableCreation: true,
            enableDeletion: true,
        }),
        createMemoryLookupManyModule({ sources: LOOKUP_MANY_SOURCES, columns: LOOKUP_MANY_COLUMNS, values: lookupManyValues }),
        createMemoryTemplatesModule({ tasks: taskTable, templates }),
        createMemoryTaskChecklistModule({ items: checklistItems }),
        createMemoryDependenciesModule({ dependencies }),
    ], [taskTable])
    const ganttModules = React.useMemo(() => [
        createLibraryModule(),
        fiscalScaleModule,
        createMemoryMarkersModule({
            markers: new MemoryTable({ idKey: 'id', rows: MARKER_ROWS }),
            project: { color: '#ca5010' },
            components: {
                chip: { onRender: props => <BetaCutoffChip {...props} /> },
                line: { onRender: props => <BetaCutoffLine {...props} /> },
            },
        }),
        createBarDraggingModule(),
        createTaskDrawingModule(),
        createTaskSelectionModule(),
        createTaskTooltipModule({
            statusColumnName: 'statuscode',
            components: {
                onRender: () => <TaskGantt.TaskTooltip.Callout>
                    <TaskGantt.TaskTooltip.Header />
                    <TaskGantt.TaskTooltip.Ui.Body>
                        <TaskGantt.TaskTooltip.FieldList>
                            <TaskGantt.TaskTooltip.Progress />
                            <TaskGantt.TaskTooltip.Field columnName='assignedto' />
                            <TaskGantt.TaskTooltip.Field columnName='priority' />
                        </TaskGantt.TaskTooltip.FieldList>
                    </TaskGantt.TaskTooltip.Ui.Body>
                    <TaskGantt.TaskTooltip.Ui.Footer>
                        <TaskGantt.TaskTooltip.FieldList>
                            <TaskGantt.TaskTooltip.DateRange />
                        </TaskGantt.TaskTooltip.FieldList>
                    </TaskGantt.TaskTooltip.Ui.Footer>
                </TaskGantt.TaskTooltip.Callout>,
            },
        }),
        createLinksModule(),
    ], [])

    const onLoad = async (taskRuntime: ITaskRuntime): Promise<ITaskGridLoadResult> => {
        return {
            store: new MemoryTaskStore({ taskRuntime, tasks: taskTable, metadata: TASK_METADATA, columns: ${t.columns} }),
            fieldMapping,
            getViews: async () => VIEWS,
            getView: async (viewId, provider) => resolveView[viewId](provider),
        }
    }

    return <TaskGrid.DatasetControl modules={datasetControlModules} enableCreation enableEditing enableDeletion stateKey='${t.storageKey}' height='100%' onLoad={onLoad}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher>
                    <DatasetControl.UserQueries.Root />
                </DatasetControl.ViewSwitcher>
                <TaskGantt.ZoomSlider />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <TaskGrid.DatasetControl.Ribbon />
                <DatasetControl.EditColumns />
                <DatasetControl.QuickFind />
                <TaskGrid.DatasetControl.Settings />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            <TaskGantt.Split stateKey='ganttSplit'>
                <TaskGrid.Root stateKey='taskGrid' modules={modules} />
                <TaskGantt.Root stateKey='gantt' modules={ganttModules} />
            </TaskGantt.Split>
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <TaskGrid.DatasetControl.PageSizeSwitcher />
            </DatasetControl.Footer.Start>
        </DatasetControl.Footer>
    </TaskGrid.DatasetControl>
}
`,i=d({storageKey:"devGanttTasks",tasks:"TASKS",columns:"TASK_COLUMNS",getColumns:"getTaskColumns"}),l=d({storageKey:"devGanttDateTimeTasks",tasks:"DATE_TIME_TASKS",columns:"DATE_TIME_TASK_COLUMNS",getColumns:"getDateTimeTaskColumns"}),c=()=>e.jsx(n,{seedCode:i}),u=()=>e.jsx(n,{seedCode:l}),m=`const fieldMapping: IFieldMapping = {
    parentId: 'parentid',
    subject: 'subject',
    stackRank: 'stackrank',
    stateCode: 'statecode',
    startDate: 'scheduledstart',
    endDate: 'scheduledend',
    percentComplete: 'percentcomplete',
}

const VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All tasks' },
    { id: 'planning', name: 'Planning' },
    { id: 'flat', name: 'Every task on its own' },
]

//the task grid reads isFlatList from a view's data
const resolveView: Record<string, (provider: ITaskDataProvider) => IDatasetControlViewDefinition<ITaskViewData>> = {
    all: () => ({ columns: getTaskColumns('subject', 'description', 'statuscode', 'priority', 'scheduledstart', 'scheduledend', 'percentcomplete').concat(LOOKUP_MANY_VIEW_COLUMNS, CHECKLIST_COLUMN, DEPENDENCY_COLUMNS) }),
    planning: provider => {
        provider.setSorting([{ name: 'scheduledstart', sortDirection: 0 }])
        return { columns: getTaskColumns('subject', 'scheduledstart', 'scheduledend', 'estimatedeffort', 'actualeffort') }
    },
    flat: provider => {
        provider.setQuickFindColumns(['subject', 'description'])
        return { columns: getTaskColumns('subject', 'statuscode').concat(LOOKUP_MANY_VIEW_COLUMNS.filter(column => column.name === 'assignedto')), data: { isFlatList: true } }
    },
}

const GridExample = () => {
    const tasks = React.useMemo(() => createStressTasks(10000), [])
    const lookupManyValues = React.useMemo(() => new MemoryTable({ idKey: 'taskId', rows: takeLookupManyValues(tasks) }), [tasks])
    const taskTable = React.useMemo(() => new MemoryTable({ idKey: TASK_METADATA.PrimaryIdAttribute, rows: tasks }), [tasks])
    const templates = React.useMemo(() => new MemoryTable({ idKey: 'id', rows: TEMPLATES }), [])
    const modules = React.useMemo(() => [
        createRowSelectionModule({ mode: 'multiple' }),
        createTaskEditingModule(),
        createSortingModule(),
        createFilteringModule(),
    ], [])
    const datasetControlModules = React.useMemo(() => [
        createLocalStorageUserQueriesModule<ITaskViewData>({ storageKey: 'devGanttStressTasks.userViews' }),
        createMemoryProjectModule({ projects: new MemoryTable({ idKey: 'id', rows: [{ id: 'website', name: 'Website Redesign', startDate: '2025-10-01', endDate: '2026-01-31' }] }), projectId: 'website' }),
        createTaskDraggingModule(),
        createMemoryCustomColumnsModule({
            columns: new MemoryTable<ICustomColumnRow>({ idKey: 'name', rows: [{ name: 'risk', displayName: 'Risk', dataType: 'OptionSet', options: ['Low', 'Medium', 'High'] }] }),
            values: new MemoryTable<ICustomColumnValuesRow>({ idKey: 'taskId' }),
            enableCreation: true,
            enableDeletion: true,
        }),
        createMemoryLookupManyModule({ sources: LOOKUP_MANY_SOURCES, columns: LOOKUP_MANY_COLUMNS, values: lookupManyValues }),
        createMemoryTemplatesModule({ tasks: taskTable, templates }),
        createMemoryTaskChecklistModule({ items: new MemoryTable({ idKey: 'id', rows: createChecklistItems(tasks) }) }),
        createMemoryDependenciesModule({ dependencies: new MemoryTable({ idKey: 'id', rows: createDependencies(tasks) }) }),
    ], [taskTable])
    const ganttModules = React.useMemo(() => [
        createLibraryModule(),
        createMarkersModule(),
        createMemoryNonWorkingDaysModule({ nonWorkingDays: new MemoryTable({ idKey: 'id', rows: NON_WORKING_DAYS }) }),
        createBarDraggingModule(),
        createTaskDrawingModule(),
        createTaskSelectionModule(),
        createTaskTooltipModule({ statusColumnName: 'statuscode' }),
        createLinksModule(),
    ], [])

    const onLoad = async (taskRuntime: ITaskRuntime): Promise<ITaskGridLoadResult> => {
        return {
            store: new MemoryTaskStore({ taskRuntime, tasks: taskTable, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
            fieldMapping,
            getViews: async () => VIEWS,
            getView: async (viewId, provider) => resolveView[viewId](provider),
        }
    }

    return <TaskGrid.DatasetControl modules={datasetControlModules} enableCreation enableEditing enableDeletion stateKey='devGanttStressTasks' height='100%' onLoad={onLoad}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher>
                    <DatasetControl.UserQueries.Root />
                </DatasetControl.ViewSwitcher>
                <TaskGantt.ZoomSlider />
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <TaskGrid.DatasetControl.Ribbon />
                <DatasetControl.EditColumns />
                <DatasetControl.QuickFind />
                <TaskGrid.DatasetControl.Settings />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Notifications />
        <DatasetControl.Body>
            <TaskGantt.Split stateKey='ganttSplit'>
                <TaskGrid.Root stateKey='stressTaskGrid' modules={modules} />
                <TaskGantt.Root stateKey='gantt' modules={ganttModules} />
            </TaskGantt.Split>
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <TaskGrid.DatasetControl.PageSizeSwitcher />
            </DatasetControl.Footer.Start>
        </DatasetControl.Footer>
    </TaskGrid.DatasetControl>
}
`,p=()=>e.jsx(n,{seedCode:m}),k=`import { Stack, Text, Toggle } from '@fluentui/react'

const fieldMapping: IFieldMapping = {
    parentId: 'parentid',
    subject: 'subject',
    stackRank: 'stackrank',
    stateCode: 'statecode',
    startDate: 'scheduledstart',
    endDate: 'scheduledend',
    duration: 'scheduleddurationminutes',
    percentComplete: 'percentcomplete',
}

//fails about every other load, so Try again on the Gantt is worth pressing a few times
const flakyModule = {
    name: 'flaky',
    onLoad: async () => {
        await new Promise(resolve => setTimeout(resolve, 800))
        if (Math.random() < 0.5) {
            throw new Error('The flaky Gantt module failed to load.')
        }
        return {}
    },
}

const GridExample = () => {
    const taskTable = React.useMemo(() => new MemoryTable({ idKey: TASK_METADATA.PrimaryIdAttribute, rows: TASKS }), [])
    const [isGanttShown, setIsGanttShown] = React.useState(true)
    const [log, setLog] = React.useState<string[]>([])
    const write = (entry: string) => setLog(entries => [new Date().toLocaleTimeString() + '  ' + entry, ...entries].slice(0, 8))
    const modules = React.useMemo(() => [createRowSelectionModule({ mode: 'multiple' }), createTaskEditingModule()], [])
    const ganttModules = React.useMemo(() => [createLibraryModule(), flakyModule], [])

    const onLoad = async (taskRuntime: ITaskRuntime): Promise<ITaskGridLoadResult> => {
        return {
            store: new MemoryTaskStore({ taskRuntime, tasks: taskTable, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
            fieldMapping,
            getViews: async () => [{ id: 'all', name: 'All tasks' }],
            getView: async () => ({ columns: getTaskColumns('subject', 'scheduledstart', 'scheduledend', 'scheduleddurationminutes'), data: {} }),
        }
    }

    const onGanttSetup = (gantt: IGantt) => {
        gantt.lifecycle.events.addEventListener('onStatusChanged', status => {
            if (status === 'ready') {
                write('Gantt ready: the chart is drawn')
            }
            if (status === 'failed') {
                write('Gantt failed: ' + (gantt.lifecycle.getError() as Error).message)
            }
        })
    }

    return <Stack tokens={{ childrenGap: 12 }} styles={{ root: { height: '100%' } }}>
        <Stack horizontal tokens={{ childrenGap: 24 }} verticalAlign='start'>
            <Toggle label='Show the Gantt' inlineLabel checked={isGanttShown} onChange={(_, checked) => setIsGanttShown(!!checked)} />
            <Stack>
                {log.map((entry, index) => <Text key={index} variant='small' styles={{ root: { fontFamily: 'Consolas, monospace' } }}>{entry}</Text>)}
            </Stack>
        </Stack>
        <Stack.Item grow styles={{ root: { minHeight: 0 } }}>
            <TaskGrid.DatasetControl enableCreation enableEditing enableDeletion stateKey='devFlakyGantt' height='100%' onLoad={onLoad}
                onReady={() => write('Dataset control onReady: the grid and the Gantt are settled')}>
                <DatasetControl.Header>
                    <DatasetControl.Header.End>
                        <TaskGrid.DatasetControl.Ribbon />
                    </DatasetControl.Header.End>
                </DatasetControl.Header>
                <DatasetControl.Body>
                    {isGanttShown
                        ? <TaskGantt.Split stateKey='ganttSplit'>
                            <TaskGrid.Root stateKey='taskGrid' modules={modules} />
                            <TaskGantt.Root stateKey='gantt' modules={ganttModules} onSetup={onGanttSetup} />
                        </TaskGantt.Split>
                        : <TaskGrid.Root stateKey='taskGrid' modules={modules} />}
                </DatasetControl.Body>
            </TaskGrid.DatasetControl>
        </Stack.Item>
    </Stack>
}
`,T=()=>e.jsx(n,{seedCode:k}),O={title:"Dev/TaskGrid/Gantt",tags:["dev-only"],parameters:{controls:{disable:!0},docs:{disable:!0}}},a={name:"Gantt (date only)",parameters:{layout:"fullscreen"},render:()=>e.jsx("div",{style:{height:"100vh",padding:18,boxSizing:"border-box"},children:e.jsx(c,{})})},s={name:"Gantt (date and time)",parameters:{layout:"fullscreen"},render:()=>e.jsx("div",{style:{height:"100vh",padding:18,boxSizing:"border-box"},children:e.jsx(u,{})})},o={name:"Stress (10k tasks)",parameters:{layout:"fullscreen"},render:()=>e.jsx("div",{style:{height:"100vh",padding:18,boxSizing:"border-box"},children:e.jsx(p,{})})},r={name:"Flaky Gantt load",parameters:{layout:"fullscreen"},render:()=>e.jsx("div",{style:{height:"100vh",padding:18,boxSizing:"border-box"},children:e.jsx(T,{})})};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Gantt (date only)',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    height: '100vh',
    padding: 18,
    boxSizing: 'border-box'
  }}><GanttTaskGrid /></div>
}`,...a.parameters?.docs?.source},description:{story:"The Core tasks with the Gantt beside the grid and every Gantt module, over date-only dates.",...a.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  name: 'Gantt (date and time)',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    height: '100vh',
    padding: 18,
    boxSizing: 'border-box'
  }}><GanttDateTimeTaskGrid /></div>
}`,...s.parameters?.docs?.source},description:{story:"The same Gantt over dates with a time of day.",...s.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Stress (10k tasks)',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    height: '100vh',
    padding: 18,
    boxSizing: 'border-box'
  }}><GanttStressTaskGrid /></div>
}`,...o.parameters?.docs?.source},description:{story:"The Gantt over 10,000 generated tasks, with every Gantt module.",...o.parameters?.docs?.description}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  name: 'Flaky Gantt load',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    height: '100vh',
    padding: 18,
    boxSizing: 'border-box'
  }}><FlakyGanttTaskGrid /></div>
}`,...r.parameters?.docs?.source},description:{story:"A Gantt whose modules fail to load about every other time, to watch the runtimes' ready and failure.",...r.parameters?.docs?.description}}};const j=["Gantt","GanttDateTime","GanttStress","GanttFlaky"];export{a as Gantt,s as GanttDateTime,r as GanttFlaky,o as GanttStress,j as __namedExportsOrder,O as default};
