import{j as e}from"./main.esm-CDRCIV8H.js";import{G as s}from"./GridExampleRunner-C5KxkQIi.js";import"./monacoEditor-DCO9YHXK.js";import"./useTheme-B4whugtP.js";import"./Dropdown-BRqtgRWs.js";import"./Panel-bLjpj9gq.js";import"./GridLivePreview-B2eAmyVJ.js";import"./MemoryTaskStore-yh-lNR22.js";import"./Grid-MoGT7oGY.js";import"./RuntimeHost-mcUYD-JS.js";import"./createCellSelectionModule-BBcNO47Q.js";import"./index.esm-BHtR6YRZ.js";import"./createMemoryRecord-C6nuqsiC.js";import"./createRowSelectionModule-D7Gh4BI4.js";import"./Ribbon-zzkskR0Z.js";import"./metadata-B9Nysgh0.js";import"./tickets-D_s_lRUA.js";import"./QuickFindAdapter-B5PVqATI.js";import"./XrmForm-DggJU39q.js";import"./Stack-CtOaMVlJ.js";import"./theming-BK3OqsiH.js";const r=`const fieldMapping: IFieldMapping = {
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
    all: provider => {
        provider.setQuickFindColumns(['subject', 'assignedto', 'tags', 'teams'])
        return { columns: getTaskColumns('subject', 'description', 'statuscode', 'priority', 'scheduledstart', 'scheduledend', 'percentcomplete').concat(LOOKUP_MANY_VIEW_COLUMNS, CHECKLIST_COLUMN, DEPENDENCY_COLUMNS) }
    },
    planning: provider => {
        provider.setSorting([{ name: 'scheduledstart', sortDirection: 0 }])
        return { columns: getTaskColumns('subject', 'scheduledstart', 'scheduledend', 'estimatedeffort', 'actualeffort') }
    },
    flat: provider => {
        provider.setQuickFindColumns(['subject', 'description', 'assignedto'])
        return { columns: getTaskColumns('subject', 'statuscode').concat(LOOKUP_MANY_VIEW_COLUMNS.filter(column => column.name === 'assignedto')), data: { isFlatList: true } }
    },
}

const DEFAULT_VIEW_KEY = 'devTasks.defaultView'

const GridExample = () => {
    const taskTable = React.useMemo(() => new MemoryTable({ idKey: TASK_METADATA.PrimaryIdAttribute, rows: TASKS }), [])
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
        createLocalStorageUserQueriesModule<ITaskViewData>({ storageKey: 'devTasks.userViews', enableSetDefault: true }),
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

    const onLoad = async (taskRuntime: ITaskRuntime): Promise<ITaskGridLoadResult> => {
        const store = new MemoryTaskStore({ taskRuntime, tasks: taskTable, metadata: TASK_METADATA, columns: TASK_COLUMNS })
        return {
            store,
            fieldMapping,
            getViews: async () => {
                const defaultViewId = localStorage.getItem(DEFAULT_VIEW_KEY) ?? 'all'
                return VIEWS.map(view => ({ ...view, default: view.id === defaultViewId }))
            },
            getView: async (viewId, provider) => resolveView[viewId](provider),
            setDefaultView: async viewId => localStorage.setItem(DEFAULT_VIEW_KEY, viewId),
        }
    }

    return <TaskGrid.DatasetControl modules={datasetControlModules} enableCreation enableEditing enableDeletion stateKey='devTasks' height='100%' onLoad={onLoad}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher enableSetDefault>
                    <DatasetControl.UserQueries.Root />
                </DatasetControl.ViewSwitcher>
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
            <TaskGrid.Root stateKey='taskGrid' modules={modules} />
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <TaskGrid.DatasetControl.PageSizeSwitcher />
            </DatasetControl.Footer.Start>
        </DatasetControl.Footer>
    </TaskGrid.DatasetControl>
}
`,n=()=>e.jsx(s,{seedCode:r}),d=`const fieldMapping: IFieldMapping = {
    parentId: 'parentid',
    subject: 'subject',
    stackRank: 'stackrank',
    stateCode: 'statecode',
    startDate: 'scheduledstart',
    endDate: 'scheduledend',
    percentComplete: 'percentcomplete',
}

const getParentId = (task: IRawRecord): string | undefined => task.parentid?.[0]?.id.guid

const getDepth = (task: IRawRecord): number => {
    const parentId = getParentId(task)
    const parent = parentId && TASKS.find(candidate => candidate[TASK_METADATA.PrimaryIdAttribute] === parentId)
    return parent ? getDepth(parent) + 1 : 0
}

//every task with subtasks can be the root
const ROOT_OPTIONS = [
    { key: '', text: '(no root)' },
    ...TASKS
        .filter(task => TASKS.some(child => getParentId(child) === task[TASK_METADATA.PrimaryIdAttribute]))
        .map(task => ({ key: task[TASK_METADATA.PrimaryIdAttribute], text: \`\${'\\u00a0\\u00a0\\u00a0\\u00a0'.repeat(getDepth(task))}\${task.subject}\` })),
]

const GridExample = () => {
    const [rootTaskId, setRootTaskId] = React.useState('')
    const taskTable = React.useMemo(() => new MemoryTable({ idKey: TASK_METADATA.PrimaryIdAttribute, rows: TASKS }), [])
    const modules = React.useMemo(() => [
        createRowSelectionModule({ mode: 'multiple' }),
        createTaskEditingModule(),
        createSortingModule(),
        createFilteringModule(),
    ], [])
    const datasetControlModules = React.useMemo(() => [
        createTaskDraggingModule(),
    ], [])

    const onLoad = async (taskRuntime: ITaskRuntime): Promise<ITaskGridLoadResult> => {
        return {
            store: new MemoryTaskStore({ taskRuntime, tasks: taskTable, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
            fieldMapping,
            getViews: async () => [{ id: 'all', name: 'All tasks' }],
            getView: async () => ({ columns: getTaskColumns('subject', 'statuscode', 'priority', 'scheduledstart', 'scheduledend', 'percentcomplete') }),
            rootTaskId: rootTaskId || undefined,
        }
    }

    return <Stack tokens={{ childrenGap: 12 }}>
        <Dropdown label='Root task' styles={{ root: { maxWidth: 360 } }} options={ROOT_OPTIONS} selectedKey={rootTaskId} onChange={(_, option) => setRootTaskId(String(option?.key ?? ''))} />
        {/* the root is read on load */}
        <TaskGrid.DatasetControl key={rootTaskId} modules={datasetControlModules} enableCreation enableEditing enableDeletion stateKey='devRootTasks' height='600px' onLoad={onLoad}>
            <DatasetControl.Header>
                <DatasetControl.Header.Start>
                    <DatasetControl.ViewSwitcher />
                </DatasetControl.Header.Start>
                <DatasetControl.Header.End>
                    <TaskGrid.DatasetControl.Ribbon />
                    <DatasetControl.QuickFind />
                    <TaskGrid.DatasetControl.Settings />
                </DatasetControl.Header.End>
            </DatasetControl.Header>
            <DatasetControl.Notifications />
            <DatasetControl.Body>
                <TaskGrid.Root stateKey='taskGrid' modules={modules} />
            </DatasetControl.Body>
            <DatasetControl.Footer>
                <DatasetControl.Footer.Start>
                    <TaskGrid.DatasetControl.PageSizeSwitcher />
                </DatasetControl.Footer.Start>
            </DatasetControl.Footer>
        </TaskGrid.DatasetControl>
    </Stack>
}
`,i=()=>e.jsx(s,{seedCode:d}),l=`const fieldMapping: IFieldMapping = {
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
        createLocalStorageUserQueriesModule<ITaskViewData>({ storageKey: 'devStressTasks.userViews' }),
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

    const onLoad = async (taskRuntime: ITaskRuntime): Promise<ITaskGridLoadResult> => {
        return {
            store: new MemoryTaskStore({ taskRuntime, tasks: taskTable, metadata: TASK_METADATA, columns: TASK_COLUMNS }),
            fieldMapping,
            getViews: async () => VIEWS,
            getView: async (viewId, provider) => resolveView[viewId](provider),
        }
    }

    return <TaskGrid.DatasetControl modules={datasetControlModules} enableCreation enableEditing enableDeletion stateKey='devStressTasks' height='100%' onLoad={onLoad}>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher>
                    <DatasetControl.UserQueries.Root />
                </DatasetControl.ViewSwitcher>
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
            <TaskGrid.Root stateKey='stressTaskGrid' modules={modules} />
        </DatasetControl.Body>
        <DatasetControl.Footer>
            <DatasetControl.Footer.Start>
                <TaskGrid.DatasetControl.PageSizeSwitcher />
            </DatasetControl.Footer.Start>
        </DatasetControl.Footer>
    </TaskGrid.DatasetControl>
}
`,c=()=>e.jsx(s,{seedCode:l}),_={title:"Dev/TaskGrid/Core",tags:["dev-only"],parameters:{controls:{disable:!0},docs:{disable:!0}}},t={name:"Core",parameters:{layout:"fullscreen"},render:()=>e.jsx("div",{style:{height:"100vh",padding:18,boxSizing:"border-box"},children:e.jsx(n,{})})},a={name:"Root task",render:()=>e.jsx("div",{style:{padding:18},children:e.jsx(i,{})})},o={name:"Stress (10k tasks)",parameters:{layout:"fullscreen"},render:()=>e.jsx("div",{style:{height:"100vh",padding:18,boxSizing:"border-box"},children:e.jsx(c,{})})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Core',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    height: '100vh',
    padding: 18,
    boxSizing: 'border-box'
  }}><CoreTaskGrid /></div>
}`,...t.parameters?.docs?.source},description:{story:"The tree over 108 memory tasks, with three views, the ribbon, quick find, edit columns and the settings.",...t.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  name: 'Root task',
  render: () => <div style={{
    padding: 18
  }}><RootTaskGrid /></div>
}`,...a.parameters?.docs?.source},description:{story:"The grid scoped to a root task, which a dropdown above it changes.",...a.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Stress (10k tasks)',
  parameters: {
    layout: 'fullscreen'
  },
  render: () => <div style={{
    height: '100vh',
    padding: 18,
    boxSizing: 'border-box'
  }}><StressTaskGrid /></div>
}`,...o.parameters?.docs?.source},description:{story:"The same grid over 10,000 generated tasks, up to eight levels deep, as a stress test.",...o.parameters?.docs?.description}}};const O=["Core","RootTask","Stress"];export{t as Core,a as RootTask,o as Stress,O as __namedExportsOrder,_ as default};
