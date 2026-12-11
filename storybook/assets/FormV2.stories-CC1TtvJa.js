import{j as e}from"./main.esm-CDRCIV8H.js";import{G as r}from"./GridExampleRunner-C5KxkQIi.js";import"./monacoEditor-DCO9YHXK.js";import"./useTheme-B4whugtP.js";import"./Dropdown-BRqtgRWs.js";import"./Panel-bLjpj9gq.js";import"./GridLivePreview-B2eAmyVJ.js";import"./MemoryTaskStore-yh-lNR22.js";import"./Grid-MoGT7oGY.js";import"./RuntimeHost-mcUYD-JS.js";import"./createCellSelectionModule-BBcNO47Q.js";import"./index.esm-BHtR6YRZ.js";import"./createMemoryRecord-C6nuqsiC.js";import"./createRowSelectionModule-D7Gh4BI4.js";import"./Ribbon-zzkskR0Z.js";import"./metadata-B9Nysgh0.js";import"./tickets-D_s_lRUA.js";import"./QuickFindAdapter-B5PVqATI.js";import"./XrmForm-DggJU39q.js";import"./Stack-CtOaMVlJ.js";import"./theming-BK3OqsiH.js";const a=`const OPTIONS = [
    { Value: 1, Label: 'Low', Color: '#107c10' },
    { Value: 2, Label: 'Medium', Color: '#c19c00' },
    { Value: 3, Label: 'High', Color: '#a4262c' },
]

/** One account held in memory. */
export const createRecord = () => createMemoryRecord({
    columns: [
        { name: 'name', displayName: 'Name', dataType: DataTypes.SingleLineText, metadata: { RequiredLevel: 2 } },
        { name: 'email', displayName: 'Email', dataType: DataTypes.SingleLineEmail },
        { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
        { name: 'website', displayName: 'Website', dataType: DataTypes.SingleLineUrl },
        { name: 'revenue', displayName: 'Revenue', dataType: DataTypes.Currency },
        { name: 'employees', displayName: 'Employees', dataType: DataTypes.WholeNone },
        { name: 'priority', displayName: 'Priority', dataType: DataTypes.OptionSet, metadata: { OptionSet: OPTIONS } },
        { name: 'since', displayName: 'Customer since', dataType: DataTypes.DateAndTimeDateOnly },
        { name: 'notes', displayName: 'Notes', dataType: DataTypes.Multiple },
    ],
    data: {
        id: '1',
        name: 'Contoso Ltd.',
        email: 'info@contoso.com',
        phone: '+420 123 456 789',
        website: 'https://contoso.com',
        revenue: 450000,
        employees: 120,
        priority: 2,
        since: '2019-03-01',
        notes: 'Makes office furniture and sells it through regional dealers.',
    },
    metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'name' },
})
`,n=`import { createRecord } from './record'

//a header in a theme of its own, drawn through its slot
const TintedHeader = (props: React.HTMLAttributes<HTMLDivElement>) => {
    const tinted = useThemeBuilder({ theme: useTheme() }, { tint: { hue: '#2f9b70', strength: 'solid' } })
    return <ThemeProvider {...props} theme={tinted} />
}

//every part is found through the form, also on tabs not opened yet
const Toolbar = (props: { form: IForm; log: (line: string) => void }) => {
    const { form, log } = props
    return <Stack horizontal wrap tokens={{ childrenGap: 8 }}>
        <DefaultButton text='Disable "notes" (closed tab)' onClick={() => {
            const notes = form.controls.get('notes')
            notes.setDisabled(!notes.isDisabled())
            log(\`notes disabled: \${notes.isDisabled()}, its tab loaded: \${notes.getTab()?.isLoaded()}\`)
        }} />
        <DefaultButton text='Hide "finance" section' onClick={() => {
            const finance = form.sections.get('finance')
            finance.setVisible(!finance.isVisible())
        }} />
        <DefaultButton text='Rename "contact" section' onClick={() => {
            const contact = form.sections.get('contact')
            contact.setLabel(contact.getLabel() === 'Contact' ? 'Who to call' : 'Contact')
        }} />
        <DefaultButton text='Hide "details" tab' onClick={() => {
            const details = form.tabs.get('details')
            details.setVisible(!details.isVisible())
        }} />
        <DefaultButton text='Rename "other" tab' onClick={() => {
            const other = form.tabs.get('other')
            other.setLabel(other.getLabel() === 'Other' ? 'Notes and more' : 'Other')
        }} />
        <DefaultButton text='Hide "phone" control' onClick={() => {
            const phone = form.controls.get('phone')
            phone.setVisible(!phone.isVisible())
        }} />
        <DefaultButton text='Open "other" tab' onClick={() => form.tabs.get('other').setActive()} />
        <DefaultButton text='List parts' onClick={() => {
            for (const tab of form.tabs.getAll()) {
                const sections = tab.getSections().map(section => \`\${section.getName()} [\${section.getControls().map(control => control.getName()).join(', ')}]\`)
                log(\`\${tab.getName()} (loaded: \${tab.isLoaded()}): \${sections.join('; ')}\`)
            }
        }} />
        <PrimaryButton text='Save' onClick={() => form.save()} />
        <DefaultButton text='Reload' onClick={() => form.reload()} />
    </Stack>
}

const GridExample = () => {
    const [form, setForm] = React.useState<IForm>()
    const [lines, setLines] = React.useState<string[]>([])
    const log = (line: string) => setLines(current => [line, ...current].slice(0, 12))

    return <Stack tokens={{ childrenGap: 12 }}>
        {form && <Toolbar form={form} log={log} />}
        <FormV2.Root
            onLoad={() => ({ record: createRecord() })}
            onSetup={form => {
                form.tabs.events.addEventListener('onActiveTabChanged', tab => log(\`opened tab \${tab.getName()}\`))
                form.events.addEventListener('onAfterSave', success => log(\`saved: \${success}\`))
                form.events.addEventListener('onDirtyStateChanged', isDirty => log(\`dirty: \${isDirty}\`))
            }}
            onReady={form => {
                setForm(form)
                log(\`ready: \${form.tabs.getAll().length} tabs, \${form.sections.getAll().length} sections, \${form.controls.getAll().length} controls\`)
            }}>
            <FormV2.Notifications />
            <FormV2.Tabs>
                <FormV2.Tab name='general' label='General'>
                    <FormV2.Column>
                        {/* an icon beside the title, and a tag at the header's end */}
                        <FormV2.Section name='contact' label='Contact'>
                            <FormV2.Section.Header>
                                <FormV2.Section.Header.Start>
                                    <Icon iconName='Contact' />
                                    <FormV2.Section.Title />
                                </FormV2.Section.Header.Start>
                                <FormV2.Section.Header.End>
                                    <Field.OptionSet label='Primary' color='#0078d4' />
                                </FormV2.Section.Header.End>
                            </FormV2.Section.Header>
                            <FormV2.Section.Body layout={{ lg: 1 }}>
                                <FormV2.Control field='name' />
                                <FormV2.Control field='email' />
                                <FormV2.Control field='phone' />
                            </FormV2.Section.Body>
                            <FormV2.Section.Footer>
                                <FormV2.Section.Footer.End>
                                    <ActionButton iconProps={{ iconName: 'Mail' }} text='Send an email' />
                                    <ActionButton iconProps={{ iconName: 'Phone' }} text='Call' />
                                </FormV2.Section.Footer.End>
                            </FormV2.Section.Footer>
                        </FormV2.Section>
                    </FormV2.Column>
                    <FormV2.Column>
                        {/* no header: only the body */}
                        <FormV2.Section name='web' label='Web'>
                            <FormV2.Section.Body layout={{ lg: 1 }} cellLabelPosition='Top'>
                                <FormV2.Control field='website' />
                            </FormV2.Section.Body>
                        </FormV2.Section>
                        {/* the header drawn through its slot, in a theme of its own */}
                        <FormV2.Section name='health' label='Account health'>
                            <FormV2.Section.Header components={{ onRender: props => <TintedHeader {...props} /> }}>
                                <FormV2.Section.Header.Start>
                                    <Icon iconName='Heart' />
                                    <FormV2.Section.Title />
                                </FormV2.Section.Header.Start>
                                <FormV2.Section.Header.End>
                                    <IconButton iconProps={{ iconName: 'More' }} />
                                </FormV2.Section.Header.End>
                            </FormV2.Section.Header>
                            <FormV2.Section.Body>
                                <Field.List>
                                    <Field.Progress percent={72} text='72%' />
                                    <Field.Value label='Open cases' iconName='Warning'>3</Field.Value>
                                    <Field.Value label='Segment' iconName='Tag'>
                                        <Field.OptionSet label='Enterprise' color='#8764b8' />
                                        <Field.OptionSet label='Renewal' color='#038387' />
                                    </Field.Value>
                                </Field.List>
                            </FormV2.Section.Body>
                        </FormV2.Section>
                    </FormV2.Column>
                </FormV2.Tab>
                <FormV2.Tab name='details' label='Details'>
                    <FormV2.Column>
                        {/* a button in the header and a status with an action in the footer */}
                        <FormV2.Section name='finance' label='Finance'>
                            <FormV2.Section.Header>
                                <FormV2.Section.Header.Start>
                                    <FormV2.Section.Title />
                                </FormV2.Section.Header.Start>
                                <FormV2.Section.Header.End>
                                    <IconButton iconProps={{ iconName: 'Refresh' }} title='Refresh' />
                                </FormV2.Section.Header.End>
                            </FormV2.Section.Header>
                            <FormV2.Section.Body layout={{ lg: 2 }}>
                                <FormV2.Control field='revenue' />
                                <FormV2.Control field='employees' />
                            </FormV2.Section.Body>
                            <FormV2.Section.Footer>
                                <FormV2.Section.Footer.Start>
                                    <Text variant='small'>From the last import, 2 hours ago</Text>
                                </FormV2.Section.Footer.Start>
                                <FormV2.Section.Footer.End>
                                    <PrimaryButton text='Recalculate' />
                                </FormV2.Section.Footer.End>
                            </FormV2.Section.Footer>
                        </FormV2.Section>
                        {/* a long title cut off on one line */}
                        <FormV2.Section name='classification' label='Classification, priority and the date the account became a customer'>
                            <FormV2.Section.Header>
                                <FormV2.Section.Header.Start>
                                    <FormV2.Section.Title nowrap />
                                </FormV2.Section.Header.Start>
                            </FormV2.Section.Header>
                            <FormV2.Section.Body layout={{ lg: 2 }}>
                                <FormV2.Control field='priority' />
                                <FormV2.Control field='since' />
                            </FormV2.Section.Body>
                        </FormV2.Section>
                    </FormV2.Column>
                </FormV2.Tab>
                <FormV2.Tab name='other' label='Other'>
                    <FormV2.Column>
                        {/* a title of your own instead of Section.Title, and a footer of text only */}
                        <FormV2.Section name='notes' label='Notes'>
                            <FormV2.Section.Header>
                                <FormV2.Section.Header.Start>
                                    <Icon iconName='EditNote' />
                                    <Text variant='mediumPlus'>What we know about them</Text>
                                </FormV2.Section.Header.Start>
                            </FormV2.Section.Header>
                            <FormV2.Section.Body>
                                <FormV2.Control field='notes' label='' />
                            </FormV2.Section.Body>
                            <FormV2.Section.Footer>
                                <FormV2.Section.Footer.Start>
                                    <Text variant='small'>Only your team sees these notes.</Text>
                                </FormV2.Section.Footer.Start>
                            </FormV2.Section.Footer>
                        </FormV2.Section>
                    </FormV2.Column>
                </FormV2.Tab>
            </FormV2.Tabs>
        </FormV2.Root>
        <Stack>
            {lines.map((line, index) => <Text key={index} variant='small'>{line}</Text>)}
        </Stack>
    </Stack>
}
`,i=()=>e.jsx(r,{seedCode:[{name:"GridExample.tsx",code:n},{name:"record.ts",code:a}],tabs:["preview","code"]}),d=`//the header's box swapped for a ThemeProvider, so everything in it takes a theme of its own
const TintedHeader = (props: React.HTMLAttributes<HTMLDivElement>) => {
    const tinted = useThemeBuilder({ theme: useTheme() }, { tint: { hue: '#2f9b70', strength: 'solid' } })
    return <ThemeProvider {...props} theme={tinted} />
}

//a Card is put together from the pieces it needs
const GridExample = () => {
    const [isSaved, setIsSaved] = React.useState(false)

    return <Stack tokens={{ childrenGap: 16 }} styles={{ root: { maxWidth: 640 } }}>
        <Card.Root>
            <Card.Header>
                <Card.Header.Start>
                    <Icon iconName='CityNext' />
                    <Card.Title>Header, body and footer</Card.Title>
                </Card.Header.Start>
                <Card.Header.End>
                    <IconButton iconProps={{ iconName: 'Edit' }} />
                    <IconButton iconProps={{ iconName: 'More' }} />
                </Card.Header.End>
            </Card.Header>
            <Card.Body>
                <Text>Contoso Ltd. makes office furniture and sells it through regional dealers.</Text>
            </Card.Body>
            <Card.Footer>
                <Card.Footer.Start>
                    <Text variant='small'>{isSaved ? 'Saved' : 'Not saved yet'}</Text>
                </Card.Footer.Start>
                <Card.Footer.End>
                    <DefaultButton text='Cancel' />
                    <PrimaryButton text='Save' onClick={() => setIsSaved(true)} />
                </Card.Footer.End>
            </Card.Footer>
        </Card.Root>

        <Card.Root>
            <Card.Header>
                <Card.Header.Start>
                    <Card.Title>Header and body, start only</Card.Title>
                </Card.Header.Start>
            </Card.Header>
            <Card.Body>
                <Text>No footer: only the pieces given are drawn.</Text>
            </Card.Body>
        </Card.Root>

        <Stack horizontal tokens={{ childrenGap: 16 }}>
            <Stack.Item grow styles={{ root: { flexBasis: 0, minWidth: 0 } }}><Card.Root>
                <Card.Header>
                    <Card.Header.Start>
                        <Card.Title>A long title that wraps onto the next line by default</Card.Title>
                    </Card.Header.Start>
                    <Card.Header.End>
                        <IconButton iconProps={{ iconName: 'More' }} />
                    </Card.Header.End>
                </Card.Header>
                <Card.Body><Text>Wraps</Text></Card.Body>
            </Card.Root></Stack.Item>
            <Stack.Item grow styles={{ root: { flexBasis: 0, minWidth: 0 } }}><Card.Root>
                <Card.Header>
                    <Card.Header.Start>
                        <Card.Title nowrap>A long title that stays on one line with nowrap</Card.Title>
                    </Card.Header.Start>
                    <Card.Header.End>
                        <IconButton iconProps={{ iconName: 'More' }} />
                    </Card.Header.End>
                </Card.Header>
                <Card.Body><Text>nowrap</Text></Card.Body>
            </Card.Root></Stack.Item>
        </Stack>

        <Card.Root>
            <Card.Body>
                <Text>Body and a footer with its end only, which stays at the end.</Text>
            </Card.Body>
            <Card.Footer>
                <Card.Footer.End>
                    <PrimaryButton text='Done' />
                </Card.Footer.End>
            </Card.Footer>
        </Card.Root>

        <Card.Root components={{ onRender: props => <div {...props} style={{ borderLeft: '4px solid #0078d4' }} /> }}>
            <Card.Header>
                <Card.Header.Start>
                    <Card.Title components={{ onRender: props => <span {...props}>★ Replaced through a slot</span> }} />
                </Card.Header.Start>
            </Card.Header>
            <Card.Body>
                <Text>Every piece draws through its onRender slot.</Text>
            </Card.Body>
        </Card.Root>

        <Card.Root>
            <Card.Header components={{ onRender: props => <TintedHeader {...props} /> }}>
                <Card.Header.Start>
                    <Icon iconName='Color' />
                    <Card.Title>Header in its own theme</Card.Title>
                </Card.Header.Start>
                <Card.Header.End>
                    <IconButton iconProps={{ iconName: 'More' }} />
                </Card.Header.End>
            </Card.Header>
            <Card.Body>
                <Text>The header's onRender slot draws a ThemeProvider, so the title, icon and button take the tinted theme.</Text>
            </Card.Body>
        </Card.Root>
    </Stack>
}
`,s=()=>e.jsx(r,{seedCode:d,tabs:["preview","code"]}),N={title:"Dev/FormV2",tags:["dev-only"],parameters:{controls:{disable:!0},docs:{disable:!0}}},t={name:"Playground",render:()=>e.jsx("div",{style:{padding:18},children:e.jsx(i,{})})},o={name:"Card",render:()=>e.jsx("div",{style:{padding:18},children:e.jsx(s,{})})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  name: 'Playground',
  render: () => <div style={{
    padding: 18
  }}><FormV2Playground /></div>
}`,...t.parameters?.docs?.source},description:{story:"Tabs, sections and controls found and changed through the runtime, before their tab is opened.",...t.parameters?.docs?.description}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  name: 'Card',
  render: () => <div style={{
    padding: 18
  }}><CardPlayground /></div>
}`,...o.parameters?.docs?.source},description:{story:"The Card the form's sections will be composed from.",...o.parameters?.docs?.description}}};const D=["Playground","Card"];export{o as Card,t as Playground,D as __namedExportsOrder,N as default};
