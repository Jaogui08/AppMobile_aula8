import { StyleSheet } from "react-native";

const stylesPan = StyleSheet.create({
    background: {
        width: "100%",
        height: "100%",
    },
    imageBackground: {
        width: "100%",
        height: "100%",
        opacity: 0.5,
        justifyContent: "center",
        alignItems: "center"
    },
    container: {
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center"
    },
    imgLogin: {
        width: 260,
        height: 110,
        marginBottom: 80
    },
    input: {
        backgroundColor: "#ffffff",
        padding: 15,
        paddingInline: 20,
        borderRadius: 25,
        width: 320,
        boxShadow: "0px 2px 5px 0px #0000008b",
        marginBottom: 20,
        color: "#000000",
        fontWeight: 600
    },
    login: {
        backgroundColor: "#315BC8",
        color: "#dad6dd",
        fontSize: 20,
        padding: 15,
        width: 300,
        textAlign: "center"
    },
    criar: {

    }
})

export default stylesPan;