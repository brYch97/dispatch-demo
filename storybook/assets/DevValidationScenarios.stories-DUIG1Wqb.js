import{j as a}from"./main.esm-ttAXALcP.js";import{r as o}from"./storyHelpers-DwWIxvt_.js";import{G as r}from"./GridExampleRunner-BGExtjnn.js";import"./monacoEditor-luECOzfm.js";import"./useTheme-DuvqRX2x.js";import"./Dropdown-BIl7MFIf.js";import"./Panel-yB5IZdOJ.js";import"./GridLivePreview-DoXkxcqZ.js";import"./MemoryTaskStore-c0be2qAR.js";import"./Grid-BvZxkdVF.js";import"./RuntimeHost-BNM_BiQE.js";import"./createCellSelectionModule-CHlVdZZU.js";import"./index.esm-BHtR6YRZ.js";import"./createMemoryRecord-CEFCplBW.js";import"./createRowSelectionModule-CWA467yz.js";import"./Ribbon-DUqF1tbB.js";import"./metadata-CAOWr1zb.js";import"./tickets-DwbE9iYb.js";import"./QuickFindAdapter-DCZSwKTG.js";import"./XrmForm-HB1aE10s.js";import"./Stack-BhbBzBGI.js";import"./theming-BK3OqsiH.js";const t=`const record = createMemoryRecord({
    columns: [
        { name: 'text', displayName: 'Text', dataType: DataTypes.SingleLineText },
        { name: 'phone', displayName: 'Phone', dataType: DataTypes.SingleLinePhone },
    ],
    data: { id: '1', text: 'Alice', phone: '+420 720 453 674' },
    metadata: { PrimaryIdAttribute: 'id', PrimaryNameAttribute: 'text' },
})

const HIDDEN_FIELD_VALIDATION = { error: true, errorMessage: 'Hidden validation should block save before the hidden tab is opened.' }

const GridExample = () => {
    const [tab, setTab] = React.useState('main')
    const [summary, setSummary] = React.useState<{ fieldName?: string; errorMessage?: string }[]>([])

    return <Form.Root onLoad={async () => ({ record })} onValidationSummaryChanged={setSummary}>
        <Stack tokens={{ childrenGap: 12 }}>
            <MessageBar messageBarType={MessageBarType.info} isMultiline>
                Scenario: hidden-tab validation registration. Start on <strong>Main</strong> and save without opening <strong>Hidden validation</strong>.
                The save should be blocked at once, because Form registers the hidden field's config.
            </MessageBar>
            {summary.length > 0 && <MessageBar messageBarType={MessageBarType.warning} isMultiline>
                {summary.map((validation, index) => <div key={index}>{validation.fieldName ?? 'form'}: {validation.errorMessage}</div>)}
            </MessageBar>}
            <Form.Notifications />
            <Form.Ribbon />
            <Form.Tabs expandedTab={tab} onTabChange={setTab}>
                <Form.Tab id='main' label='Main'>
                    <Form.Column>
                        <Form.Section label='Visible fields' layout={{ lg: 1 }}>
                            <Form.Field name='text'><Form.Cell><Form.Control /></Form.Cell></Form.Field>
                        </Form.Section>
                    </Form.Column>
                </Form.Tab>
                <Form.Tab id='hidden' label='Hidden validation'>
                    <Form.Column>
                        <Form.Section label='Hidden field config' layout={{ lg: 1 }}>
                            <Form.Field name='phone' requiredLevel={2} validation={HIDDEN_FIELD_VALIDATION}>
                                <Form.Cell><Form.Control /></Form.Cell>
                            </Form.Field>
                        </Form.Section>
                    </Form.Column>
                </Form.Tab>
            </Form.Tabs>
        </Stack>
    </Form.Root>
}
`,i=()=>a.jsx(r,{seedCode:t,tabs:["preview","code"]}),E={title:"Dev/Form/Validation scenarios",tags:["dev-only"],parameters:{controls:{disable:!0},docs:{disable:!0}}},e={name:"Hidden-tab validation registration",render:()=>o(a.jsx(i,{}))};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  name: 'Hidden-tab validation registration',
  render: () => renderStory(<HiddenTabValidationExample />)
}`,...e.parameters?.docs?.source}}};const I=["HiddenTabValidationRegistration"];export{e as HiddenTabValidationRegistration,I as __namedExportsOrder,E as default};
