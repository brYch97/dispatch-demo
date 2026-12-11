import{j as a}from"./main.esm-CDRCIV8H.js";import{r as o}from"./storyHelpers-Dk0SgILK.js";import{G as r}from"./GridExampleRunner-C5KxkQIi.js";import"./monacoEditor-DCO9YHXK.js";import"./useTheme-B4whugtP.js";import"./Dropdown-BRqtgRWs.js";import"./Panel-bLjpj9gq.js";import"./GridLivePreview-B2eAmyVJ.js";import"./MemoryTaskStore-yh-lNR22.js";import"./Grid-MoGT7oGY.js";import"./RuntimeHost-mcUYD-JS.js";import"./createCellSelectionModule-BBcNO47Q.js";import"./index.esm-BHtR6YRZ.js";import"./createMemoryRecord-C6nuqsiC.js";import"./createRowSelectionModule-D7Gh4BI4.js";import"./Ribbon-zzkskR0Z.js";import"./metadata-B9Nysgh0.js";import"./tickets-D_s_lRUA.js";import"./QuickFindAdapter-B5PVqATI.js";import"./XrmForm-DggJU39q.js";import"./Stack-CtOaMVlJ.js";import"./theming-BK3OqsiH.js";const t=`const record = createMemoryRecord({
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
