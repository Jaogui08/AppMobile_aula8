import { ScrollView, View, Text, Image, Pressable } from "react-native";
import stylesPan from "./css/style-panaderia";
import { Link } from "expo-router";
import PanCard from "./components/PanCard";
import { useState } from "react";
import PanModal from "./components/PanModal";

export default function PanFrutos() {
    const [modalVisible, setModalVisible] = useState(false);
    
      // guardar as informações do curso selecionado 
    const [selectedPan, setSelectedPan] = useState({
        title: "",
        description: "",
        professor: "",
        hours: "",
        image: null //para iniciar vazio 
    });

    const [quantidade, setQuantidade] = useState(1);

    function aumentar() {
        setQuantidade(quantidade + 1);
    }

    function diminuir() {
        if (quantidade > 1) {
            setQuantidade(quantidade - 1);
        }
    }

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

            <Text style={{fontSize: 40, width: 250, textAlign: "center", fontWeight: 700, color: "#FFEAD5", marginTop: 5, marginBottom: 110}}>Pan de Frutos Secos</Text>

            <View style={stylesPan.infos}>
                <Image style={stylesPan.infosImage} source={require("../assets/pan-frutos.png")}/>
                <Text style={{width: 270, fontSize: 16, textAlign: "justify", fontWeight: 300}}>Pan de masa madre hecho con harina 100% integral y con trozos de almendras.{"\n"}Es libre de sodio, contiene una buena fuente de proteína vegetal y es libre de azúcar añadida.</Text>
                <Text style={{backgroundColor: "#315bc8", color: "#ffffff", padding: 20, paddingInline: 60, borderRadius: 30, fontWeight: 600, marginTop: 20}}>COMPRAR</Text>

                <View style={{backgroundColor: "#E9967A", width: 80, height: 25, borderRadius: 25, flexDirection: "row", alignItems: "center", justifyContent: "space-around", marginTop: 20}}>

                    <Pressable onPress={diminuir}>
                        <Text style={{fontSize: 19, fontWeight: "bold"}}>-</Text>
                    </Pressable>

                    <View style={{backgroundColor: "#fff", width: 20, height: 20, borderRadius: 20, alignItems: "center", justifyContent: "center"}}>
                        <Text style={{fontSize: 14, fontWeight: "bold"}}>{quantidade}</Text>
                    </View>

                    <Pressable onPress={aumentar}>
                        <Text style={{fontSize: 19, fontWeight: "bold"}}>+</Text>
                    </Pressable>

                </View>

                <PanModal
                
                        //função que vai cuidar da visibilidade
                        visible={modalVisible}
                        // função para cuidar de quando vai fechar 
                        onClose={function () {
                          setModalVisible(false);
                        }}
                        //e as informações que vão ser passada para o balão 
                        title={selectedPan.title}
                        description={selectedPan.description}
                        professor={selectedPan.professor}
                        hours={selectedPan.hours}
                        image={selectedPan.image}
                      />

                <View style={stylesPan.tab}>
                    <Image style={{width: 45, height: 62}} source={require("../assets/inicio.png")}/>
                    <Image style={{width: 50, height: 60}} source={require("../assets/club.png")}/>
                    <Image style={{width: 32, height: 60}} source={require("../assets/pedidos.png")}/>
                    <Image style={{width: 38, height: 60}} source={require("../assets/perfil.png")}/>
                </View>

            </View>

        </View>
    );
}