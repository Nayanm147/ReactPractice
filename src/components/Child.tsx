const Child = (props: any) => {
    const childData = "Monu";
    const sendData = () => {
        console.log("child function called.");
        props.sendDataToParent(childData);
        //triggers function in parent component and sends data to parent component.
        //const [dataFromchild, setDataFromChild] = useState("");
        // const getDataFromChild = (data: string) => {
        //     console.log("parent function called.");
        //     setDataFromChild(data);
        // };
    };
    return (
        <>
            <h2>Child Component</h2>
            <p>Parent data in child component: {props.dataFromParent}</p>
            <p>Child data in child component: {childData}</p>
            <button onClick={sendData}>Send child data to parent</button>

        </>
    );
};
export default Child;