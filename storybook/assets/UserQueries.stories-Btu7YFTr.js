import{j as t}from"./main.esm-CDRCIV8H.js";import{G as a}from"./GridExampleRunner-C5KxkQIi.js";import"./monacoEditor-DCO9YHXK.js";import"./useTheme-B4whugtP.js";import"./Dropdown-BRqtgRWs.js";import"./Panel-bLjpj9gq.js";import"./GridLivePreview-B2eAmyVJ.js";import"./MemoryTaskStore-yh-lNR22.js";import"./Grid-MoGT7oGY.js";import"./RuntimeHost-mcUYD-JS.js";import"./createCellSelectionModule-BBcNO47Q.js";import"./index.esm-BHtR6YRZ.js";import"./createMemoryRecord-C6nuqsiC.js";import"./createRowSelectionModule-D7Gh4BI4.js";import"./Ribbon-zzkskR0Z.js";import"./metadata-B9Nysgh0.js";import"./tickets-D_s_lRUA.js";import"./QuickFindAdapter-B5PVqATI.js";import"./XrmForm-DggJU39q.js";import"./Stack-CtOaMVlJ.js";import"./theming-BK3OqsiH.js";const o={name:"GridExample.tsx",code:`import { createDealViewDataModule, loadDeals } from './views'
import { createDealUserQueriesModule } from './userQueries'
import { DealsBody } from './DealsBody'

const GridExample = () => {
    const datasetControlModules = React.useMemo(() => [createDealUserQueriesModule(), createDealViewDataModule()], [])

    return <DatasetControl.Root modules={datasetControlModules} onLoad={loadDeals} stateKey='scratch-user-queries' height='600px'>
        <DatasetControl.Header>
            <DatasetControl.Header.Start>
                <DatasetControl.ViewSwitcher enableSetDefault>
                    <DatasetControl.UserQueries.Root />
                </DatasetControl.ViewSwitcher>
            </DatasetControl.Header.Start>
            <DatasetControl.Header.End>
                <DatasetControl.EditColumns />
                <DatasetControl.QuickFind />
            </DatasetControl.Header.End>
        </DatasetControl.Header>
        <DatasetControl.Body>
            <DealsBody />
        </DatasetControl.Body>
    </DatasetControl.Root>
}
`},r={name:"views.ts",code:`/** How a view draws the deals. */
export type DealLayout = 'grid' | 'gallery' | 'board' | 'timeline' | 'leaderboard'

/** What a user view keeps beside its columns. */
export interface IDealViewData {
    sorting?: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[]
    filtering?: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null
    searchQuery?: string
    /** A grid when not given. */
    layout?: DealLayout
}

declare module '@talxis/base-controls' {
    interface IUserQuerySavedValueMap {
        sorting: ComponentFramework.PropertyHelper.DataSetApi.SortStatus[]
        filtering: ComponentFramework.PropertyHelper.DataSetApi.FilterExpression | null
        searchQuery: string
        layout: DealLayout
    }
}

export const where = (attributeName: string, operator: IOperator, value: string) => ({ filterOperator: 0, conditions: [{ attributeName, conditionOperator: operator.Value, value }] })

//the deal name is what quick find searches
const DEALS = DEAL_COLUMNS.map(column => ({ ...column, isPrimary: column.name === 'name' }))
const getDealColumn = (name: string) => DEALS.find(column => column.name === name)!

//the deal columns a view shows, in the order it shows them
const columns = (...names: string[]) => names.map((name, order) => ({ ...getDealColumn(name), order }))
//what a view filters by without showing it
const hidden = (...names: string[]) => names.map(name => ({ ...getDealColumn(name), isHidden: true }))

const WON = '4'

const byValue = (provider: IDataProvider) => provider.setSorting([{ name: 'value', sortDirection: 1 }])

const SYSTEM_VIEWS: IDatasetControlView[] = [
    { id: 'all', name: 'All deals' },
    { id: 'won', name: 'Won deals' },
    { id: 'likely', name: 'Likely to close' },
    { id: 'pipeline', name: 'Board: Pipeline' },
    { id: 'biggest', name: 'Gallery: Biggest deals' },
    { id: 'closing', name: 'Timeline: Closing dates' },
    { id: 'owners', name: 'Leaderboard: Account managers' },
]

const resolveView: Record<string, (provider: IDataProvider) => IDatasetControlViewDefinition<IDealViewData>> = {
    all: () => ({ columns: columns('name', 'owner', 'stage', 'value', 'probability', 'closedate') }),
    won: provider => {
        provider.setFiltering(where('stage', Operators.Equal, WON))
        return { columns: [...columns('name', 'owner', 'value', 'closedate'), ...hidden('stage')] }
    },
    likely: provider => {
        provider.setFiltering(where('probability', Operators.GreaterThanOrEqual, '70'))
        return { columns: columns('name', 'owner', 'probability') }
    },
    pipeline: provider => {
        byValue(provider)
        return { columns: columns('name', 'owner', 'stage', 'value'), data: { layout: 'board' } }
    },
    biggest: provider => {
        byValue(provider)
        return { columns: columns('name', 'value', 'stage'), data: { layout: 'gallery' } }
    },
    closing: provider => {
        provider.setFiltering(where('stage', Operators.LessThan, WON))
        return { columns: [...columns('name', 'owner', 'closedate'), ...hidden('stage')], data: { layout: 'timeline' } }
    },
    owners: () => ({ columns: columns('name', 'owner', 'value'), data: { layout: 'leaderboard' } }),
}

const DEFAULT_VIEW_KEY = 'scratch.userQueries.defaultView'

/** The items, followed by numbered copies of them, so the lists are long enough to scroll. */
export const withCopies = <T extends { id: string, name: string }>(items: T[], rounds: number): T[] => [
    ...items,
    ...Array.from({ length: rounds }, (_, round) => items.map(item => ({ ...item, id: \`\${item.id}-\${round + 2}\`, name: \`\${item.name} \${round + 2}\` }))).flat(),
]

/** Saves what the deals show beside their columns with every user view and puts it back as it opens. */
export const createDealViewDataModule = (): IDatasetControlModule => ({
    name: 'dealViewData',
    onLoad: datasetControl => {
        const provider = () => datasetControl.provider
        datasetControl.modules.observe('userQueries', userQueries => {
            const unsaveWithViews = [
                userQueries.saveWithView('sorting', () => provider().getSorting(), (sorting, provider) => provider.setSorting(sorting)),
                userQueries.saveWithView('filtering', () => provider().getFiltering(), (filtering, provider) => provider.setFiltering(filtering)),
                userQueries.saveWithView('searchQuery', () => provider().getSearchQuery() || undefined, (searchQuery, provider) => provider.setSearchQuery(searchQuery)),
                userQueries.saveWithView('layout', () => datasetControl.getView()?.data?.layout),
            ]
            return () => unsaveWithViews.forEach(unsaveWithView => unsaveWithView())
        })
        return {}
    },
})

/** The deals and the system views; the control opens a view on the provider. */
export const loadDeals = async (): Promise<IDatasetControlViewsStore<IDealViewData>> => {
    await new Promise(resolve => setTimeout(resolve, 600))
    const provider = new MemoryDataProvider({
        dataSource: DEAL_ROWS.map(row => ({ ...row })),
        metadata: { PrimaryIdAttribute: DEAL_PRIMARY_ID, PrimaryNameAttribute: 'name', LogicalName: 'docs_deal', EntitySetName: 'docs_deals' },
    })
    //offers every deal column to Edit columns and user views
    provider.hooks.availableColumns.add(columns => columns.push(...DEALS))
    return {
        provider,
        getViews: async () => {
            const defaultViewId = localStorage.getItem(DEFAULT_VIEW_KEY)
            return withCopies(SYSTEM_VIEWS, 4).map(view => ({ ...view, default: view.id === defaultViewId }))
        },
        getView: async (viewId, provider) => resolveView[viewId.replace(/-\\d+$/, '')](provider),
        setDefaultView: async viewId => localStorage.setItem(DEFAULT_VIEW_KEY, viewId),
    }
}
`},s={name:"userQueries.ts",code:`import { IDealViewData, where, withCopies } from './views'

const STORAGE_KEY = 'scratch.userQueries'

const USER_VIEWS: { id: string, name: string, columns: string[], hidden?: string[], data: IDealViewData }[] = [
    { id: 'ben', name: "Ben's deals", columns: ['name', 'stage', 'closedate'], hidden: ['owner'], data: { filtering: where('owner', Operators.Equal, 'Ben Carter'), sorting: [{ name: 'closedate', sortDirection: 1 }] } },
    { id: 'renewals', name: 'Renewals', columns: ['name', 'owner', 'closedate'], data: { searchQuery: '*renewal' } },
    { id: 'migrations', name: 'Migrations', columns: ['name', 'owner', 'value'], data: { searchQuery: '*migration', sorting: [{ name: 'value', sortDirection: 0 }] } },
    { id: 'likelyWins', name: 'Likely wins', columns: ['name', 'probability', 'value'], data: { filtering: where('probability', Operators.GreaterThanOrEqual, '70'), sorting: [{ name: 'probability', sortDirection: 1 }] } },
    { id: 'anna', name: "Board: Anna's pipeline", columns: ['name', 'stage', 'value'], hidden: ['owner'], data: { filtering: where('owner', Operators.Equal, 'Anna Novak'), layout: 'board' } },
    { id: 'contoso', name: 'Gallery: Contoso', columns: ['name', 'owner', 'value'], data: { searchQuery: 'Contoso', layout: 'gallery' } },
    { id: 'lost', name: 'Gallery: Lost deals', columns: ['name', 'owner', 'value'], hidden: ['stage'], data: { filtering: where('stage', Operators.Equal, '5'), layout: 'gallery' } },
    { id: 'closingSoon', name: 'Timeline: Closing soon', columns: ['name', 'owner', 'closedate'], data: { sorting: [{ name: 'closedate', sortDirection: 0 }], layout: 'timeline' } },
    { id: 'bigTickets', name: 'Leaderboard: Big tickets', columns: ['name', 'owner', 'value'], data: { filtering: where('value', Operators.GreaterThanOrEqual, '20000'), layout: 'leaderboard' } },
    { id: 'fabrikam', name: 'Gallery: Fabrikam by value', columns: ['name', 'stage', 'value'], data: { searchQuery: 'Fabrikam', sorting: [{ name: 'value', sortDirection: 1 }], layout: 'gallery' } },
]

//a long list to scroll, written once in the shape createLocalStorageUserQueriesModule keeps
const seedUserViews = () => {
    if (localStorage.getItem(STORAGE_KEY)) {
        return
    }
    const records = withCopies(USER_VIEWS, 3).map(({ id, name, columns, hidden = [], data }) => ({ id, name, view: JSON.stringify({ columns: [...columns.map((name, order) => ({ name, order })), ...hidden.map(name => ({ name, isHidden: true }))], data }) }))
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records))
}

/** The user's views of the deals, kept in this browser. */
export const createDealUserQueriesModule = () => {
    seedUserViews()
    return createLocalStorageUserQueriesModule<IDealViewData>({ storageKey: STORAGE_KEY, enableSetDefault: true })
}
`},l={name:"DealsBody.tsx",code:`import { DealLayout, IDealViewData } from './views'
import { DealGallery } from './DealGallery'
import { DealBoard } from './DealBoard'
import { DealTimeline } from './DealTimeline'
import { OwnerLeaderboard } from './OwnerLeaderboard'

const DealGrid = () => {
    const modules = React.useMemo(() => [
        createRowSelectionModule({ mode: 'multiple' }),
        createSortingModule(),
        createFilteringModule(),
    ], [])
    return <Grid.ClientSide stateKey='grid' modules={modules} />
}

const LAYOUTS: { [layout in DealLayout]: () => JSX.Element } = {
    grid: DealGrid,
    gallery: DealGallery,
    board: DealBoard,
    timeline: DealTimeline,
    leaderboard: OwnerLeaderboard,
}

//the control mounts anew for every view, so the layout is read once
export const DealsBody = () => {
    const control = useDatasetControl<IDealViewData>()
    const Layout = React.useMemo(() => LAYOUTS[control.getView()?.data?.layout ?? 'grid'], [])
    return <Layout />
}
`},n={name:"dealParts.tsx",code:`//the office photos the products example uses
const PHOTO_IDS = ['1571624436279-b272aff752b5', '1532622785990-d2c36a76f5a6', '1623177623442-979c1e42c255', '1593430980369-68efc5a5eb34', '1540932239986-30128078f3c5', '1702471896913-97a7e7f59745', '1688578735427-994ecdea3ea4', '1569235186275-626cb53b83ce']

const AVATAR_COLORS = ['#0f6cbd', '#8764b8', '#038387', '#ca5010']

/** The account a deal is for, the part of its name before the colon. */
export const getAccount = (deal: IRecord): string => deal.getValue('name').split(':')[0]

/** A photo of the deal's account, the same for every deal of the account. */
export const getDealPhoto = (deal: IRecord): string => {
    const account = getAccount(deal)
    const hash = [...account].reduce((sum, character) => sum + character.charCodeAt(0), 0)
    return \`https://images.unsplash.com/photo-\${PHOTO_IDS[hash % PHOTO_IDS.length]}?w=480&h=280&fit=crop&auto=format\`
}

const styles = mergeStyleSets({
    avatar: { display: 'inline-flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', color: '#fff', fontWeight: 600, flexShrink: 0 },
    card: { border: '1px solid #edebe9', borderRadius: 6, background: '#fff', cursor: 'pointer', boxShadow: '0 1px 2px rgba(0,0,0,.06)', selectors: { ':hover': { boxShadow: '0 2px 8px rgba(0,0,0,.12)' } } },
    selected: { outline: '2px solid #0f6cbd', outlineOffset: -2 },
})

export const OwnerAvatar = (props: { owner: string, size?: number }) => {
    const size = props.size ?? 28
    const initials = props.owner.split(' ').map(part => part[0]).join('')
    const color = AVATAR_COLORS[[...props.owner].reduce((sum, character) => sum + character.charCodeAt(0), 0) % AVATAR_COLORS.length]
    return <span className={styles.avatar} title={props.owner} style={{ width: size, height: size, fontSize: size * 0.4, background: color }}>{initials}</span>
}

/** The deals and their selection, drawn again when either changes. */
export const useDeals = () => {
    const provider = useDataProviderEvents(['onNewDataLoaded', 'onRecordsSelected', 'onRecordColumnValueChanged'])
    const selectedIds = provider.getSelectedRecordIds()
    const toggle = (ids: string[]) => {
        const isSelected = ids.every(id => selectedIds.includes(id))
        provider.setSelectedRecordIds(isSelected ? selectedIds.filter(id => !ids.includes(id)) : [...new Set([...selectedIds, ...ids])])
    }
    return { deals: provider.getRecords(), isSelected: (id: string) => selectedIds.includes(id), toggle }
}

/** A clickable card that shows whether it is selected. */
export const DealCard = (props: { isSelected: boolean, onClick: () => void, className?: string, children: React.ReactNode }) =>
    <div className={[styles.card, props.isSelected ? styles.selected : '', props.className ?? ''].join(' ')} onClick={props.onClick}>{props.children}</div>
`},i={name:"DealGallery.tsx",code:`import { DealCard, getDealPhoto, OwnerAvatar, useDeals } from './dealParts'

const styles = mergeStyleSets({
    gallery: { display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', alignContent: 'start', gap: 16, padding: '4px 2px 16px', height: '100%', overflow: 'auto', boxSizing: 'border-box' },
    card: { overflow: 'hidden' },
    photo: { display: 'block', width: '100%', height: 130, objectFit: 'cover' },
    details: { padding: 12, display: 'flex', flexDirection: 'column', gap: 6 },
    footer: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
    stage: { fontSize: 12, padding: '2px 8px', borderRadius: 10, background: '#f3f2f1' },
})

//the deals as photo cards; clicking a card selects it
export const DealGallery = () => {
    const { deals, isSelected, toggle } = useDeals()

    return <div className={styles.gallery}>
        {deals.map(deal => <DealCard key={deal.getRecordId()} className={styles.card} isSelected={isSelected(deal.getRecordId())} onClick={() => toggle([deal.getRecordId()])}>
            <img className={styles.photo} src={getDealPhoto(deal)} alt='' loading='lazy' />
            <div className={styles.details}>
                <Text variant='mediumPlus' styles={{ root: { fontWeight: 600 } }} block nowrap>{deal.getFormattedValue('name')}</Text>
                <Text variant='large'>{deal.getFormattedValue('value')}</Text>
                <div className={styles.footer}>
                    <OwnerAvatar owner={deal.getValue('owner')} />
                    <span className={styles.stage}>{deal.getFormattedValue('stage')}</span>
                </div>
            </div>
        </DealCard>)}
    </div>
}
`},d={name:"DealBoard.tsx",code:`import { DealCard, getAccount, OwnerAvatar, useDeals } from './dealParts'

const styles = mergeStyleSets({
    board: { display: 'flex', gap: 12, height: '100%', overflowX: 'auto', paddingBottom: 8, boxSizing: 'border-box' },
    column: { flex: '0 0 240px', display: 'flex', flexDirection: 'column', background: '#f3f2f1', borderRadius: 8, minHeight: 0 },
    header: { padding: '10px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' },
    cards: { flex: 1, overflowY: 'auto', padding: '0 8px 8px', display: 'flex', flexDirection: 'column', gap: 8 },
    card: { padding: 10, display: 'flex', flexDirection: 'column', gap: 6 },
    footer: { display: 'flex', alignItems: 'center', justifyContent: 'space-between' },
})

//the deals in a column per stage; clicking a card selects it
export const DealBoard = () => {
    const { deals, isSelected, toggle } = useDeals()
    const stages = new Map<number, { label: string, deals: IRecord[] }>()
    for (const deal of deals) {
        const stage = deal.getValue('stage')
        const column = stages.get(stage) ?? { label: deal.getFormattedValue('stage'), deals: [] }
        column.deals.push(deal)
        stages.set(stage, column)
    }

    return <div className={styles.board}>
        {[...stages.entries()].sort(([a], [b]) => a - b).map(([stage, column]) => <div key={stage} className={styles.column}>
            <div className={styles.header}>
                <Text styles={{ root: { fontWeight: 600 } }}>{column.label}</Text>
                <Text variant='small'>{column.deals.length}</Text>
            </div>
            <div className={styles.cards}>
                {column.deals.map(deal => <DealCard key={deal.getRecordId()} className={styles.card} isSelected={isSelected(deal.getRecordId())} onClick={() => toggle([deal.getRecordId()])}>
                    <Text variant='small'>{getAccount(deal)}</Text>
                    <Text styles={{ root: { fontWeight: 600 } }}>{deal.getFormattedValue('name').split(': ')[1]}</Text>
                    <div className={styles.footer}>
                        <Text>{deal.getFormattedValue('value')}</Text>
                        <OwnerAvatar owner={deal.getValue('owner')} size={24} />
                    </div>
                </DealCard>)}
            </div>
        </div>)}
    </div>
}
`},c={name:"DealTimeline.tsx",code:`import { DealCard, OwnerAvatar, useDeals } from './dealParts'

const NO_DATE = 'No close date'

const styles = mergeStyleSets({
    timeline: { height: '100%', overflowY: 'auto', padding: '4px 4px 16px', boxSizing: 'border-box' },
    month: { margin: '16px 0 8px', selectors: { ':first-child': { marginTop: 0 } } },
    item: { display: 'flex', gap: 12, alignItems: 'stretch', marginLeft: 8, paddingLeft: 16, borderLeft: '2px solid #c8c6c4' },
    date: { width: 52, flexShrink: 0, textAlign: 'center', paddingTop: 10 },
    card: { flex: 1, padding: '8px 12px', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 12 },
    name: { flex: 1, minWidth: 0 },
    overdue: { color: '#a4262c' },
})

//the deals along their close dates, month by month; clicking a deal selects it
export const DealTimeline = () => {
    const { deals, isSelected, toggle } = useDeals()
    const sorted = [...deals].sort((a, b) => (a.getValue('closedate') ?? '9999').localeCompare(b.getValue('closedate') ?? '9999'))
    const months = new Map<string, IRecord[]>()
    for (const deal of sorted) {
        const date = deal.getValue('closedate')
        const month = date ? dayjs(date).format('MMMM YYYY') : NO_DATE
        months.set(month, [...months.get(month) ?? [], deal])
    }

    return <div className={styles.timeline}>
        {[...months.entries()].map(([month, monthDeals]) => <React.Fragment key={month}>
            <Text variant='large' block className={styles.month}>{month}</Text>
            {monthDeals.map(deal => {
                const date = deal.getValue('closedate')
                const isOverdue = !!date && dayjs(date).isBefore(dayjs(), 'day') && deal.getValue('stage') < 4
                return <div key={deal.getRecordId()} className={styles.item}>
                    <div className={styles.date}>
                        <Text variant='small' className={isOverdue ? styles.overdue : undefined}>{date ? dayjs(date).format('D MMM') : '—'}</Text>
                    </div>
                    <DealCard className={styles.card} isSelected={isSelected(deal.getRecordId())} onClick={() => toggle([deal.getRecordId()])}>
                        <OwnerAvatar owner={deal.getValue('owner')} />
                        <div className={styles.name}>
                            <Text block nowrap styles={{ root: { fontWeight: 600 } }}>{deal.getFormattedValue('name')}</Text>
                            <Text variant='small' className={isOverdue ? styles.overdue : undefined}>{isOverdue ? 'Overdue · ' : ''}{deal.getFormattedValue('stage')}</Text>
                        </div>
                        <Text>{deal.getFormattedValue('value')}</Text>
                    </DealCard>
                </div>
            })}
        </React.Fragment>)}
    </div>
}
`},m={name:"OwnerLeaderboard.tsx",code:`import { usePcfContext } from '@talxis/base-controls'
import { DealCard, OwnerAvatar, useDeals } from './dealParts'

const WON = 4

const styles = mergeStyleSets({
    leaderboard: { height: '100%', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10, padding: '4px 2px 16px', boxSizing: 'border-box' },
    row: { display: 'flex', alignItems: 'center', gap: 16, padding: '12px 16px' },
    rank: { width: 24, fontSize: 20, fontWeight: 600, color: '#8a8886' },
    owner: { width: 180, flexShrink: 0 },
    bar: { flex: 1, height: 10, borderRadius: 5, background: '#f3f2f1', overflow: 'hidden' },
    fill: { height: '100%', borderRadius: 5, background: 'linear-gradient(90deg, #0f6cbd, #8764b8)' },
    total: { width: 110, textAlign: 'right' },
})

//the account managers ranked by what their deals are worth; clicking one selects their deals
export const OwnerLeaderboard = () => {
    const { deals, isSelected, toggle } = useDeals()
    const { formatting } = usePcfContext()
    const owners = new Map<string, { total: number, won: number, ids: string[] }>()
    for (const deal of deals) {
        const owner = owners.get(deal.getValue('owner')) ?? { total: 0, won: 0, ids: [] }
        owner.total += deal.getValue('value')
        owner.won += deal.getValue('stage') === WON ? 1 : 0
        owner.ids.push(deal.getRecordId())
        owners.set(deal.getValue('owner'), owner)
    }
    const ranked = [...owners.entries()].sort(([, a], [, b]) => b.total - a.total)
    const best = ranked[0]?.[1].total ?? 1

    return <div className={styles.leaderboard}>
        {ranked.map(([name, owner], index) => <DealCard key={name} className={styles.row} isSelected={owner.ids.every(isSelected)} onClick={() => toggle(owner.ids)}>
            <span className={styles.rank}>{index + 1}</span>
            <OwnerAvatar owner={name} size={36} />
            <div className={styles.owner}>
                <Text block styles={{ root: { fontWeight: 600 } }}>{name}</Text>
                <Text variant='small'>{owner.ids.length} deals · {owner.won} won</Text>
            </div>
            <div className={styles.bar}><div className={styles.fill} style={{ width: \`\${owner.total / best * 100}%\` }} /></div>
            <Text variant='large' className={styles.total}>{formatting.formatCurrency(owner.total, 0)}</Text>
        </DealCard>)}
    </div>
}
`},u=[o,r,s,l,n,i,d,c,m],g=()=>t.jsx(a,{seedCode:u}),_={title:"Dev/DatasetControl/User queries",tags:["dev-only"],parameters:{controls:{disable:!0},docs:{disable:!0}}},e={name:"Playground",render:()=>t.jsx("div",{style:{padding:18},children:t.jsx(g,{})})};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  render: () => <div style={{
    padding: 18
  }}><UserQueriesDatasetControl /></div>
}`,...e.parameters?.docs?.source},description:{story:"The deals with the user queries module: Save as new view and Manage views in the view switcher, kept in memory.",...e.parameters?.docs?.description}}};const F=["Playground"];export{e as Playground,F as __namedExportsOrder,_ as default};
