import { ScrollView, View, Text, Image } from "react-native";
import stylesPan from "./css/style-panaderia";
import { Link } from "expo-router";
import PanCard from "./components/PanCard";
import { useState } from "react";

export default function PanFrutos() {
    const [modalVisible, setModalVisible] = useState(false);
    
      // guardar as informações do curso selecionado 
      const [selectedCourse, setSelectedCourse] = useState({
        title: "",
        description: "",
        professor: "",
        hours: "",
        image: null //para iniciar vazio 
      });

    return (
        <View style={stylesPan.containerHome2}>
            <View style={stylesPan.nav1}>
                <Image style={{ width: 40, height: 40 }} source={require("../assets/menu-nav2.png")} />
                <Link href={"/login-panaderia"}>
                    <Image style={{ width: 160, height: 52 }} source={require("../assets/logo-nav2.png")} />
                </Link>
                <Image style={{ width: 40, height: 40 }} source={require("../assets/cart-nav2.png")} />
            </View>

            <View style={stylesPan.buscar02}>
                <Text style={{color:"#bdbdbd", fontSize: 20, marginLeft: 10}}>Buscar</Text>
                <Image style={{ width: 30, height: 30 }} source={require("../assets/search02.png")} />
            </View>

            <Text style={{fontSize: 40, width: 250, textAlign: "center", fontWeight: 700, color: "#FFEAD5", marginTop: 5}}>Pan de Frutos Secos</Text>

            <View style={stylesPan.infos}>
                <Image source={require("../assets/pan-frutos.png")}/>
                <Text>Pan de masa madre hecho con harina 100% integral y con trozos de almendras.{"\n"}Es libre de sodio, contiene una buena fuente de proteína vegetal y es libre de azúcar añadida.</Text>
                <Text onPress={function () {

                }}>Comprar</Text>
            </View>

            <View style={stylesPan.tab}>
                <Image source={require("../assets/inicio.png")}/>
                <Image source={require("../assets/club.png")}/>
                <Image source={require("../assets/pedidos.png")}/>
                <Image source={require("../assets/perfil.png")}/>
            </View>

        </View>
    );
}