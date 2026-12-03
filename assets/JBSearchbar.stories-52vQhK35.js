import{a as e,i as t,s as n}from"./preload-helper-CT_b8DTk.js";import{q as r,t as i}from"./iframe-OzWmqqFI.js";import{r as a,t as o}from"./react-BNnlY7Vn.js";import{n as s,t as c}from"./react-B8EV5DvH.js";import{r as l,t as ee}from"./react-jDr9Ni6m.js";import{n as u,t as te}from"./main-RDxp6Clb.js";import{r as d,t as f}from"./react-Da8COZm_.js";import{r as p,t as ne}from"./react-CdrgNrIT.js";import{n as m,t as h}from"./react-Cml89T1x.js";import{n as g,t as re}from"./dist-C5DUfNXn.js";import{n as _,r as v,t as y}from"./react-Cj_A8WER.js";function b(e){let t=e.querySelector(`jb-searchbar`);return k(t).toBeTruthy(),k(t.shadowRoot).toBeTruthy(),t}function x(e){let t=e.querySelector(`jb-extra-filter`);return k(t).toBeTruthy(),k(t.shadowRoot).toBeTruthy(),t}function ie(e){let t=e.shadowRoot?.querySelector(`.filter-select`);return k(t).toBeTruthy(),t}function S(e){let t=e.shadowRoot?.querySelector(`#ColumnSelectOptionList`);return k(t).toBeTruthy(),t}function C(e){let t=e.shadowRoot?.querySelector(`.intent-submit-button`);return k(t).toBeTruthy(),t}function w(e,t){let n=e.shadowRoot?.querySelector(`.intent-input-wrapper ${t}`);return k(n).toBeTruthy(),n}function ae(e){let t=e.shadowRoot?.querySelector(`input`);return k(t).toBeTruthy(),t}function T(e,t=0){let n=e.shadowRoot?.querySelectorAll(`.filter-item`)[t];return k(n).toBeTruthy(),n}async function E(e,t){let n=S(e);return await j(()=>{k(n.optionList.map(e=>e.key)).toEqual(t)}),n.optionList}function D(e,t){let n=ie(e),r=S(e).optionList.find(e=>e.key===t);k(r).toBeTruthy(),n.value=r,n.dispatchEvent(new Event(`change`,{bubbles:!0}))}async function O(e,t,n,r=n){let i=w(e,t),a=ae(i);return await A.type(a,n),await j(()=>{k(i.value).toBe(r)}),i}var k,A,j,M=t((()=>{({expect:k,userEvent:A,waitFor:j}=__STORYBOOK_MODULE_TEST__)})),N=e({ChangeExtraFields:()=>X,Events:()=>Y,FilterManagement:()=>J,Normal:()=>U,RTLSample:()=>G,SearchInteraction:()=>q,SearchOnChange:()=>K,Size:()=>W,SubmitIntentFromOutside:()=>Z,__namedExportsOrder:()=>Q,default:()=>B}),P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$=t((()=>{P=n(r(),1),y(),c(),o(),ee(),te(),f(),ne(),M(),re(),h(),F=i(),{expect:I,fn:L,userEvent:R,waitFor:z}=__STORYBOOK_MODULE_TEST__,B={title:`Components/JBSearchbar`,component:v},V=g.helpers.multiple(()=>g.company.name(),{count:50}),H={searchbarLoad:L(),searchbarInit:L(),search:L(),extraFilterLoad:L(),extraFilterInit:L(),intentSubmit:L()},U={args:{children:(0,F.jsxs)(P.Fragment,{children:[(0,F.jsxs)(`div`,{slot:`filter`,children:[(0,F.jsx)(s,{placeholder:`text filter`,name:`textFilter`,clearable:!0}),(0,F.jsx)(l,{placeholder:`number filter`,name:`numberFilter`,showControlButton:!0}),(0,F.jsxs)(d,{placeholder:`Option filter`,name:`optionFilter`,children:[(0,F.jsx)(p,{value:`1`,children:`Option 1`}),(0,F.jsx)(p,{value:`2`,children:`Option 2`}),(0,F.jsx)(p,{value:`3`,children:`Option 3`})]}),(0,F.jsx)(d,{placeholder:`Multi select`,name:`multiSelectFilter`,multiple:!0,children:V.map(e=>(0,F.jsxs)(p,{value:e,children:[(0,F.jsx)(m,{}),e]}))})]}),(0,F.jsxs)(_,{onExtractDisplayValue:e=>{switch(e.name){case`extraDateFilter`:return e.dom.displayValue}return String(e.value)},children:[(0,F.jsx)(s,{name:`extraTextFilter`,"data-label":`text filter`,placeholder:`Simple Text Filter`}),(0,F.jsx)(l,{name:`extraNumberFilter`,"data-label":`number filter`,placeholder:`Simple Number Filter`}),(0,F.jsx)(s,{name:`extraMinimumFilter`,"data-label":`minimum 3 `,placeholder:`type 3 char and more to approve`,validationList:[{validator:/.{3}/g,message:`you must enter 3 value`}]}),(0,F.jsx)(u,{name:`extraDateFilter`,"data-label":`date filter`,placeholder:`Simple Date Filter`,required:!0}),(0,F.jsx)(s,{name:`extraOneTime`,"data-label":`one time`,placeholder:`you can only use this one time`,"data-max-count":1})]})]}),onSearch:()=>{console.log(`search happened`)}},play:async({canvasElement:e})=>{let t=b(e),n=x(e),r=Array.from(n.children).map(e=>e.getAttribute(`name`));await E(n,[`extraTextFilter`,`extraNumberFilter`,`extraMinimumFilter`,`extraDateFilter`,`extraOneTime`]),D(n,`extraMinimumFilter`),await z(()=>{I(n.inputState).toBe(`FILL_VALUE`),I(w(n,`jb-input[name="extraMinimumFilter"]`)).toBeTruthy(),I(C(n).classList.contains(`--active`)).toBe(!1)}),await O(n,`jb-input[name="extraMinimumFilter"]`,`ab`),await z(()=>{I(C(n).classList.contains(`--active`)).toBe(!1)}),await O(n,`jb-input[name="extraMinimumFilter"]`,`c`,`abc`),await z(()=>{I(C(n).classList.contains(`--active`)).toBe(!0)}),await R.click(C(n)),await z(()=>{I(n.inputState).toBe(`SELECT_COLUMN`),I(t.value).toContainEqual({name:`extraMinimumFilter`,label:`minimum 3 `,value:`abc`,displayValue:`abc`}),I(T(t).textContent).toContain(`minimum 3 : abc`),I(Array.from(n.children).map(e=>e.getAttribute(`name`))).toEqual(r)})}},W={args:{children:(0,F.jsxs)(P.Fragment,{children:[(0,F.jsxs)(`div`,{slot:`filter`,children:[(0,F.jsx)(s,{placeholder:`text filter`,name:`textFilter`,size:`sm`}),(0,F.jsxs)(d,{placeholder:`Option filter`,name:`optionFilter`,size:`sm`,children:[(0,F.jsx)(p,{value:`1`,children:`Option 1`}),(0,F.jsx)(p,{value:`2`,children:`Option 2`}),(0,F.jsx)(p,{value:`3`,children:`Option 3`})]})]}),(0,F.jsxs)(_,{size:`sm`,onExtractDisplayValue:e=>{switch(e.name){case`extraDateFilter`:return e.dom.displayValue}return String(e.value)},children:[(0,F.jsx)(s,{"data-label":`text filter`,placeholder:`Simple Text Filter`,size:`sm`}),(0,F.jsx)(s,{name:`extraMinimumFilter`,"data-label":`minimum 3 `,placeholder:`type 3 char and more to approve`,size:`sm`,validationList:[{validator:/.{3}/g,message:`you must enter 3 value`}]}),(0,F.jsx)(u,{name:`extraDateFilter`,"data-label":`date filter`,placeholder:`Simple Date Filter`,size:`sm`,required:!0})]}),(0,F.jsx)(`div`,{slot:`divider`})]}),onSearch:()=>{console.log(`search happened`)},size:`sm`,isLoading:!0},play:async({canvasElement:e})=>{let t=b(e);await z(()=>{I(t.isLoading).toBe(!0),I(t.hasAttribute(`is-loading`)).toBe(!0)})}},G={args:{},parameters:{themes:{themeOverride:`rtl`}}},K={args:{...U.args,searchOnChange:!0}},q={args:{children:(0,F.jsx)(`div`,{slot:`filter`,children:(0,F.jsx)(s,{name:`query`,placeholder:`Search`})}),onSearch:L()},play:async({canvasElement:e,args:t})=>{let n=b(e);n.search(),await z(()=>{I(t.onSearch).toHaveBeenCalled(),I(n.value).toEqual([{name:`query`,label:`query`,value:``}])})}},J={args:{children:(0,F.jsx)(`div`,{slot:`filter`,children:(0,F.jsx)(s,{name:`query`,placeholder:`Search`})})},play:async({canvasElement:e})=>{let t=b(e);t.filterList.push({name:`status`,label:`Status`,value:`active`,displayValue:`Active`}),await z(()=>{I(t.value).toContainEqual({name:`status`,label:`Status`,value:`active`,displayValue:`Active`}),I(T(t).textContent).toContain(`Status: Active`)}),t.filterList[0].displayValue=`Inactive`,t.renderFilterList(),await z(()=>I(T(t).textContent).toContain(`Status: Inactive`)),t.deleteFilter(0),await z(()=>I(t.filterList).toHaveLength(0))}},Y={render:()=>(0,F.jsx)(v,{onLoad:H.searchbarLoad,onInit:H.searchbarInit,onSearch:H.search,children:(0,F.jsx)(_,{onLoad:H.extraFilterLoad,onInit:H.extraFilterInit,onIntentSubmit:H.intentSubmit,children:(0,F.jsx)(s,{name:`status`,"data-label":`Status`})})}),play:async({canvasElement:e})=>{let t=b(e),n=x(e);t.dispatchEvent(new CustomEvent(`load`)),t.dispatchEvent(new CustomEvent(`init`)),t.dispatchEvent(new CustomEvent(`search`)),n.dispatchEvent(new CustomEvent(`load`)),n.dispatchEvent(new CustomEvent(`init`)),n.dispatchEvent(new CustomEvent(`intent-submit`,{detail:{name:`status`,label:`Status`,value:`active`,displayValue:`Active`}})),await z(()=>{I(H.searchbarLoad).toHaveBeenCalled(),I(H.searchbarInit).toHaveBeenCalled(),I(H.search).toHaveBeenCalled(),I(H.extraFilterLoad).toHaveBeenCalled(),I(H.extraFilterInit).toHaveBeenCalled(),I(H.intentSubmit).toHaveBeenCalled()})}},X={render:()=>{let[e,t]=(0,P.useState)(!1);return(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:`1rem`},children:[(0,F.jsx)(v,{children:(0,F.jsxs)(_,{placeholder:`choose on of the options`,children:[(0,F.jsx)(s,{label:`Name`,name:`name`,required:!0,message:`enter your name`}),e&&(0,F.jsx)(l,{label:`Age`,name:`age`,message:`enter your age`})]})}),(0,F.jsxs)(`div`,{style:{display:`flex`,flexDirection:`row`,gap:`0.5rem`},children:[(0,F.jsx)(a,{onClick:()=>t(!0),children:`Add Age Filter`}),(0,F.jsx)(a,{onClick:()=>t(!1),children:`Hide Age Filter`})]})]})},play:async({canvasElement:e})=>{let t=x(e),n=Array.from(e.querySelectorAll(`jb-button`)),r=n.find(e=>e.textContent?.includes(`Add Age Filter`)),i=n.find(e=>e.textContent?.includes(`Hide Age Filter`));I(r).toBeTruthy(),I(i).toBeTruthy(),await E(t,[`name`]),await R.click(r),await E(t,[`name`,`age`]),await R.click(i),await E(t,[`name`])}},Z={render:()=>{let e=P.useRef(null),[t,n]=(0,P.useState)(``);return(0,F.jsxs)(`div`,{children:[(0,F.jsxs)(v,{children:[(0,F.jsx)(`div`,{slot:`filter`,children:(0,F.jsx)(s,{placeholder:`text filter`,name:`textFilter`,clearable:!0})}),(0,F.jsxs)(_,{ref:e,onExtractDisplayValue:e=>{switch(e.name){case`extraDateFilter`:return e.dom.displayValue}return String(e.value)},children:[(0,F.jsx)(s,{name:`extraTextFilter`,"data-label":`text filter`,placeholder:`Simple Text Filter`,required:!0}),(0,F.jsx)(l,{name:`extraNumberFilter`,"data-label":`number filter`,placeholder:`Simple Number Filter`,required:!0}),(0,F.jsx)(s,{name:`extraMinimumFilter`,"data-label":`minimum 3 `,placeholder:`type 3 char and more to approve`,validationList:[{validator:/.{3}/g,message:`you must enter 3 value`}]}),(0,F.jsx)(u,{name:`extraDateFilter`,"data-label":`date filter`,placeholder:`Simple Date Filter`,required:!0}),(0,F.jsx)(s,{name:`extraOneTime`,"data-label":`one time`,placeholder:`you can only use this one time`,"data-max-count":1,required:!0})]})]}),(0,F.jsx)(a,{style:{marginBlock:`1rem`},onClick:async()=>{if(e.current)try{await e.current.trySubmit(),n(`submitted`)}catch{n(`invalid`)}},children:`Submit Unfinished Intent`}),(0,F.jsx)(`output`,{"data-testid":`submission-status`,"aria-live":`polite`,children:t})]})},play:async({canvasElement:e})=>{let t=x(e),n=Array.from(e.querySelectorAll(`jb-button`)).find(e=>e.textContent?.includes(`Submit Unfinished Intent`)),r=e.querySelector(`[data-testid="submission-status"]`),i=L();I(n).toBeTruthy(),I(r).toBeTruthy(),t.addEventListener(`intent-submit`,i),await E(t,[`extraTextFilter`,`extraNumberFilter`,`extraMinimumFilter`,`extraDateFilter`,`extraOneTime`]),D(t,`extraTextFilter`),await z(()=>I(t.inputState).toBe(`FILL_VALUE`)),await R.click(n),await z(()=>I(r.value).toBe(`invalid`)),I(t.inputState).toBe(`FILL_VALUE`),I(i).not.toHaveBeenCalled(),await O(t,`jb-input[name="extraTextFilter"]`,`valid value`),await z(()=>I(t.intentColumn.active).toBe(!0)),await R.click(n),await z(()=>{I(r.value).toBe(`submitted`),I(t.inputState).toBe(`SELECT_COLUMN`),I(i).toHaveBeenCalledTimes(1),I(i.mock.calls[0][0].detail).toEqual({name:`extraTextFilter`,label:`text filter`,value:`valid value`,displayValue:`valid value`})})}},Q=[`Normal`,`Size`,`RTLSample`,`SearchOnChange`,`SearchInteraction`,`FilterManagement`,`Events`,`ChangeExtraFields`,`SubmitIntentFromOutside`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Fragment>
        <div slot="filter">
          <JBInput placeholder="text filter" name="textFilter" clearable />
          <JBNumberInput placeholder="number filter" name="numberFilter" showControlButton />
          <JBSelect placeholder="Option filter" name="optionFilter">
            <JBOption value="1">Option 1</JBOption>
            <JBOption value="2">Option 2</JBOption>
            <JBOption value="3">Option 3</JBOption>
          </JBSelect>
          <JBSelect placeholder="Multi select" name="multiSelectFilter" multiple>
            {companyList.map(x => <JBOption value={x}>
                <JBCheckbox />
                {x}
              </JBOption>)}
          </JBSelect>
        </div>
        <JBExtraFilter onExtractDisplayValue={arg => {
        switch (arg.name) {
          case "extraDateFilter":
            return (arg.dom as unknown as JBDateInputWebComponent).displayValue;
        }
        return String(arg.value);
      }}>
          <JBInput name="extraTextFilter" data-label="text filter" placeholder="Simple Text Filter" />
          <JBNumberInput name="extraNumberFilter" data-label="number filter" placeholder="Simple Number Filter" />
          <JBInput name="extraMinimumFilter" data-label="minimum 3 " placeholder="type 3 char and more to approve" validationList={[{
          validator: /.{3}/g,
          message: "you must enter 3 value"
        }]} />
          <JBDateInput name="extraDateFilter" data-label="date filter" placeholder="Simple Date Filter" required />
          <JBInput name="extraOneTime" data-label="one time" placeholder="you can only use this one time" data-max-count={1} />
        </JBExtraFilter>
      </Fragment>,
    onSearch: () => {
      console.log("search happened");
    }
  },
  play: async ({
    canvasElement
  }) => {
    const searchbar = getSearchbar(canvasElement);
    const extraFilter = getExtraFilter(canvasElement);
    const initialFilterOrder = Array.from(extraFilter.children).map(filter => filter.getAttribute("name"));
    await waitForExtraFilterOptions(extraFilter, ["extraTextFilter", "extraNumberFilter", "extraMinimumFilter", "extraDateFilter", "extraOneTime"]);
    chooseExtraFilter(extraFilter, "extraMinimumFilter");
    await waitFor(() => {
      expect(extraFilter.inputState).toBe("FILL_VALUE");
      expect(getIntentInput(extraFilter, 'jb-input[name="extraMinimumFilter"]')).toBeTruthy();
      expect(getIntentSubmitButton(extraFilter).classList.contains("--active")).toBe(false);
    });
    await fillIntentInput(extraFilter, 'jb-input[name="extraMinimumFilter"]', "ab");
    await waitFor(() => {
      expect(getIntentSubmitButton(extraFilter).classList.contains("--active")).toBe(false);
    });
    await fillIntentInput(extraFilter, 'jb-input[name="extraMinimumFilter"]', "c", "abc");
    await waitFor(() => {
      expect(getIntentSubmitButton(extraFilter).classList.contains("--active")).toBe(true);
    });
    await userEvent.click(getIntentSubmitButton(extraFilter));
    await waitFor(() => {
      expect(extraFilter.inputState).toBe("SELECT_COLUMN");
      expect(searchbar.value).toContainEqual({
        name: "extraMinimumFilter",
        label: "minimum 3 ",
        value: "abc",
        displayValue: "abc"
      });
      expect(getFilterChip(searchbar).textContent).toContain("minimum 3 : abc");
      expect(Array.from(extraFilter.children).map(filter => filter.getAttribute("name"))).toEqual(initialFilterOrder);
    });
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Fragment>
        <div slot="filter">
          <JBInput placeholder="text filter" name="textFilter" size="sm" />
          <JBSelect placeholder="Option filter" name="optionFilter" size="sm">
            <JBOption value="1">Option 1</JBOption>
            <JBOption value="2">Option 2</JBOption>
            <JBOption value="3">Option 3</JBOption>
          </JBSelect>
        </div>
        <JBExtraFilter size="sm" onExtractDisplayValue={arg => {
        switch (arg.name) {
          case "extraDateFilter":
            return (arg.dom as unknown as JBDateInputWebComponent).displayValue;
        }
        return String(arg.value);
      }}>
          <JBInput data-label="text filter" placeholder="Simple Text Filter" size="sm" />
          <JBInput name="extraMinimumFilter" data-label="minimum 3 " placeholder="type 3 char and more to approve" size="sm" validationList={[{
          validator: /.{3}/g,
          message: "you must enter 3 value"
        }]} />
          <JBDateInput name="extraDateFilter" data-label="date filter" placeholder="Simple Date Filter" size="sm" required />
        </JBExtraFilter>
        <div slot="divider"></div>
      </Fragment>,
    onSearch: () => {
      console.log("search happened");
    },
    size: "sm",
    isLoading: true
  },
  play: async ({
    canvasElement
  }) => {
    const searchbar = getSearchbar(canvasElement);
    await waitFor(() => {
      expect(searchbar.isLoading).toBe(true);
      expect(searchbar.hasAttribute("is-loading")).toBe(true);
    });
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: {
    // placeholder: 'نوع فیلتر را انتخاب کنید',
  },
  parameters: {
    themes: {
      themeOverride: "rtl"
    }
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    ...Normal.args,
    searchOnChange: true
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    children: <div slot="filter">
        <JBInput name="query" placeholder="Search" />
      </div>,
    onSearch: fn()
  },
  play: async ({
    canvasElement,
    args
  }) => {
    const searchbar = getSearchbar(canvasElement);
    searchbar.search();
    await waitFor(() => {
      expect(args.onSearch).toHaveBeenCalled();
      expect(searchbar.value).toEqual([{
        name: "query",
        label: "query",
        value: ""
      }]);
    });
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    children: <div slot="filter">
        <JBInput name="query" placeholder="Search" />
      </div>
  },
  play: async ({
    canvasElement
  }) => {
    const searchbar = getSearchbar(canvasElement);
    searchbar.filterList.push({
      name: "status",
      label: "Status",
      value: "active",
      displayValue: "Active"
    });
    await waitFor(() => {
      expect(searchbar.value).toContainEqual({
        name: "status",
        label: "Status",
        value: "active",
        displayValue: "Active"
      });
      expect(getFilterChip(searchbar).textContent).toContain("Status: Active");
    });
    searchbar.filterList[0].displayValue = "Inactive";
    searchbar.renderFilterList();
    await waitFor(() => expect(getFilterChip(searchbar).textContent).toContain("Status: Inactive"));
    searchbar.deleteFilter(0);
    await waitFor(() => expect(searchbar.filterList).toHaveLength(0));
  }
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => <JBSearchbar onLoad={lifecycleCallbacks.searchbarLoad} onInit={lifecycleCallbacks.searchbarInit} onSearch={lifecycleCallbacks.search}>
      <JBExtraFilter onLoad={lifecycleCallbacks.extraFilterLoad} onInit={lifecycleCallbacks.extraFilterInit} onIntentSubmit={lifecycleCallbacks.intentSubmit}>
        <JBInput name="status" data-label="Status" />
      </JBExtraFilter>
    </JBSearchbar>,
  play: async ({
    canvasElement
  }) => {
    const searchbar = getSearchbar(canvasElement);
    const extraFilter = getExtraFilter(canvasElement);
    searchbar.dispatchEvent(new CustomEvent("load"));
    searchbar.dispatchEvent(new CustomEvent("init"));
    searchbar.dispatchEvent(new CustomEvent("search"));
    extraFilter.dispatchEvent(new CustomEvent("load"));
    extraFilter.dispatchEvent(new CustomEvent("init"));
    extraFilter.dispatchEvent(new CustomEvent("intent-submit", {
      detail: {
        name: "status",
        label: "Status",
        value: "active",
        displayValue: "Active"
      }
    }));
    await waitFor(() => {
      expect(lifecycleCallbacks.searchbarLoad).toHaveBeenCalled();
      expect(lifecycleCallbacks.searchbarInit).toHaveBeenCalled();
      expect(lifecycleCallbacks.search).toHaveBeenCalled();
      expect(lifecycleCallbacks.extraFilterLoad).toHaveBeenCalled();
      expect(lifecycleCallbacks.extraFilterInit).toHaveBeenCalled();
      expect(lifecycleCallbacks.intentSubmit).toHaveBeenCalled();
    });
  }
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: () => {
    const [showExtraFilter, setShowExtraFilter] = useState<boolean>(false);
    return <div style={{
      display: "flex",
      flexDirection: "column",
      gap: "1rem"
    }}>
        <JBSearchbar>
          <JBExtraFilter placeholder="choose on of the options">
            <JBInput label="Name" name="name" required message="enter your name" />
            {showExtraFilter && <JBNumberInput label="Age" name="age" message="enter your age" />}
          </JBExtraFilter>
        </JBSearchbar>
        <div style={{
        display: "flex",
        flexDirection: "row",
        gap: "0.5rem"
      }}>
          <JBButton onClick={() => setShowExtraFilter(true)}>Add Age Filter</JBButton>
          <JBButton onClick={() => setShowExtraFilter(false)}>Hide Age Filter</JBButton>
        </div>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const extraFilter = getExtraFilter(canvasElement);
    const buttons = Array.from(canvasElement.querySelectorAll("jb-button"));
    const addAgeButton = buttons.find(button => button.textContent?.includes("Add Age Filter"));
    const hideAgeButton = buttons.find(button => button.textContent?.includes("Hide Age Filter"));
    expect(addAgeButton).toBeTruthy();
    expect(hideAgeButton).toBeTruthy();
    await waitForExtraFilterOptions(extraFilter, ["name"]);
    await userEvent.click(addAgeButton!);
    await waitForExtraFilterOptions(extraFilter, ["name", "age"]);
    await userEvent.click(hideAgeButton!);
    await waitForExtraFilterOptions(extraFilter, ["name"]);
  }
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: () => {
    const extraFilterRef = React.useRef<JBExtraFilterWebComponent>(null);
    const [submissionStatus, setSubmissionStatus] = useState("");
    const submitIntent = async () => {
      if (!extraFilterRef.current) return;
      try {
        await extraFilterRef.current.trySubmit();
        setSubmissionStatus("submitted");
      } catch {
        setSubmissionStatus("invalid");
      }
    };
    return <div>
        <JBSearchbar>
          <div slot="filter">
            <JBInput placeholder="text filter" name="textFilter" clearable />
          </div>
          <JBExtraFilter ref={extraFilterRef} onExtractDisplayValue={arg => {
          switch (arg.name) {
            case "extraDateFilter":
              return (arg.dom as unknown as JBDateInputWebComponent).displayValue;
          }
          return String(arg.value);
        }}>
            <JBInput name="extraTextFilter" data-label="text filter" placeholder="Simple Text Filter" required />
            <JBNumberInput name="extraNumberFilter" data-label="number filter" placeholder="Simple Number Filter" required />
            <JBInput name="extraMinimumFilter" data-label="minimum 3 " placeholder="type 3 char and more to approve" validationList={[{
            validator: /.{3}/g,
            message: "you must enter 3 value"
          }]} />
            <JBDateInput name="extraDateFilter" data-label="date filter" placeholder="Simple Date Filter" required />
            <JBInput name="extraOneTime" data-label="one time" placeholder="you can only use this one time" data-max-count={1} required />
          </JBExtraFilter>
        </JBSearchbar>
        <JBButton style={{
        marginBlock: "1rem"
      }} onClick={submitIntent}>
          Submit Unfinished Intent
        </JBButton>
        <output data-testid="submission-status" aria-live="polite">
          {submissionStatus}
        </output>
      </div>;
  },
  play: async ({
    canvasElement
  }) => {
    const extraFilter = getExtraFilter(canvasElement);
    const submitButton = Array.from(canvasElement.querySelectorAll("jb-button")).find(button => button.textContent?.includes("Submit Unfinished Intent"));
    const submissionStatus = canvasElement.querySelector<HTMLOutputElement>('[data-testid="submission-status"]');
    const onIntentSubmit = fn();
    expect(submitButton).toBeTruthy();
    expect(submissionStatus).toBeTruthy();
    extraFilter.addEventListener("intent-submit", onIntentSubmit);
    await waitForExtraFilterOptions(extraFilter, ["extraTextFilter", "extraNumberFilter", "extraMinimumFilter", "extraDateFilter", "extraOneTime"]);
    chooseExtraFilter(extraFilter, "extraTextFilter");
    await waitFor(() => expect(extraFilter.inputState).toBe("FILL_VALUE"));
    await userEvent.click(submitButton!);
    await waitFor(() => expect(submissionStatus!.value).toBe("invalid"));
    expect(extraFilter.inputState).toBe("FILL_VALUE");
    expect(onIntentSubmit).not.toHaveBeenCalled();
    await fillIntentInput(extraFilter, 'jb-input[name="extraTextFilter"]', "valid value");
    await waitFor(() => expect(extraFilter.intentColumn.active).toBe(true));
    await userEvent.click(submitButton!);
    await waitFor(() => {
      expect(submissionStatus!.value).toBe("submitted");
      expect(extraFilter.inputState).toBe("SELECT_COLUMN");
      expect(onIntentSubmit).toHaveBeenCalledTimes(1);
      expect(onIntentSubmit.mock.calls[0][0].detail).toEqual({
        name: "extraTextFilter",
        label: "text filter",
        value: "valid value",
        displayValue: "valid value"
      });
    });
  }
}`,...Z.parameters?.docs?.source}}}}));$();export{X as ChangeExtraFields,Y as Events,J as FilterManagement,U as Normal,G as RTLSample,q as SearchInteraction,K as SearchOnChange,W as Size,Z as SubmitIntentFromOutside,Q as __namedExportsOrder,B as default,$ as n,N as t};