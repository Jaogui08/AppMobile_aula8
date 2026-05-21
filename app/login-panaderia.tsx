import { ImageBackground, View, Text } from "react-native";
import stylesPan from "./css/style-panaderia";
import HeaderImage from "./components/HeaderImage";
import FormField from "./components/FormField";
import { Link } from "expo-router";

export default function Login(){
    return(
        <ImageBackground source={require("../assets/pan.png")} style={stylesPan.background} imageStyle={stylesPan.imageBackground}>
            <View style={stylesPan.container}>
                <HeaderImage/>

                <FormField placeholder={"Usuario"} secure={false}/>
                <FormField placeholder={"Contraseña"} secure={true}/>

                <Link style={stylesPan.login} href={"/login"}>
                    <Text>Iniciar sesión</Text>
                </Link>

                <Text style={{color: "#315BC8", fontSize: 20, fontWeight: 700}}>¿Olvidaste tu contraseña?</Text>

                <Text style={stylesPan.criar}>Crear cuenta</Text>

                <Text style={{color: "#315BC8", fontSize: 20, fontWeight: 700}}>¿Necesitas Ayuda?</Text>
            </View>
        </ImageBackground>
    );
}