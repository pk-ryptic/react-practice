import { useState } from "react";

const Accordion = () => {

    const data = [
        {
        id  : '1',
        question: "What are accordion components?",
        answer:
            "Accordion components are user interface elements used for organizing and presenting content in a collapsible manner. They typically consist of a header, content, and an expand/collapse action.",
        },
        {
        id  : '2',
        question: "What are they used for?",
        answer:
            "They are commonly employed in various contexts, including FAQs, product descriptions, navigation menus, settings panels, and data tables, to save screen space and provide a structured and user-friendly interface for presenting information or options.",
        },
        {
        id  : '3',
        question: "Accordion as a musical instrument",
        answer:
            "The accordion is a musical instrument with a keyboard and bellows. It produces sound by air passing over reeds when the player expands or compresses the bellows, used in various music genres.",
        },
        {
        id  : '4',
        question: "Can I create an accordion component with a different framework?",
        answer:
            "Yes of course, it is very possible to create an accordion component with another framework.",
        },
    ];

    const [selected, setSelected] = useState(null);
    const [enableMultiSelection, setEnableMultiSelection] = useState<boolean>(false);
    const [multiple, setMultiple] = useState<any>([]);

    const handleSingleSelection = (getCurrentId: any) => {
        setSelected(getCurrentId === selected ? null : getCurrentId)
        console.log(getCurrentId);
    }

    console.log(`selected: ${selected}`)

    const handleMultiSelection = (getCurrentId: any) => {
        let cpyMultiple = [...multiple];
        const findIndexOfCurrentId = cpyMultiple.indexOf(getCurrentId);

        console.log(findIndexOfCurrentId);
        if (findIndexOfCurrentId === -1) {
            cpyMultiple.push(getCurrentId);
        } else {
            cpyMultiple.splice(findIndexOfCurrentId, 1);
        }
        setMultiple(cpyMultiple);
    }

    console.log(selected, multiple)

    return (
      <div>
        <div className="flex justify-center pt-5">
          <button
            onClick={() => setEnableMultiSelection(!enableMultiSelection)}
            className="border-2 p-2 bg-gray-400 cursor-pointer"
          >
            Enable Multi Selection
          </button>
        </div>
        <div className="flex justify-center font-bold p-10">
          <div className="w-[600px]">
            {data && data.length > 0 ? (
              data.map((dataItem) => (
                <div className="mb-4">
                  <div
                    onClick={
                      enableMultiSelection
                        ? () => handleMultiSelection(dataItem.id)
                        : () => handleSingleSelection(dataItem.id)
                    }
                    className="cursor-pointer flex justify-between items-center bg-gray-200 p-4 rounded-lg"
                  >
                    <h3>{dataItem.question}</h3>
                    <span className="ml-4">+</span>
                  </div>
                  {
                    enableMultiSelection ? multiple.indexOf(dataItem.id) !== -1 && 
                    <div className="text-red-500 p-4 bg-gray-200 rounded-lg">{dataItem.answer}</div> : selected === dataItem.id && <div className="text-red-500 p-4 bg-gray-200 rounded-lg">{dataItem.answer}</div>
                  }
                  {/* {selected === dataItem.id ? (
                    <div className="text-red-500 p-4 bg-gray-200 rounded-lg">
                      {dataItem.answer}
                    </div>
                  ) : (
                    <div>
                      <br />
                    </div>
                  )} */}
                </div>
              ))
            ) : (
              <div>No data present</div>
            )}
          </div>
        </div>
      </div>
    );
}

export default Accordion;