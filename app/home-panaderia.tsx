import { ScrollView, View, Text, Image } from "react-native";
import stylesPan from "./css/style-panaderia";
import { Link } from "expo-router";
import PanCard from "./components/PanCard";

export default function Home() {
    return (
        <ScrollView contentContainerStyle={stylesPan.containerHome}>
            <View style={stylesPan.nav1}>
                <Image style={{ width: 40, height: 40 }} source={require("../assets/menu-nav1.png")} />
                <Link href={"/login-panaderia"}>
                    <Image style={{ width: 160, height: 52 }} source={require("../assets/logo-nav1.png")} />
                </Link>
                <Image style={{ width: 40, height: 40 }} source={require("../assets/cart-nav1.png")} />
            </View>

            <View style={stylesPan.local}>
                <Image style={{ width: 30, height: 30 }} source={require("../assets/local-ping.png")} />
                <Text style={{ fontSize: 17, fontWeight: 700, color: "#79747E" }}>Ubicación</Text>
            </View>

            <View style={stylesPan.texts}>
                <Text style={{ fontSize: 18, fontWeight: 500, color: "#79747E" }}>Hola, Marilyn</Text>
                <Text style={{ fontSize: 30, fontWeight: 900, color: "#79747E" }}>Buenas migas</Text>
            </View>

            <View style={stylesPan.buscar}>
                <Image style={{ width: 25, height: 25 }} source={require("../assets/search.png")} />
                <Text style={{ fontSize: 19, color: "#79747E", fontWeight: 600 }}>Qué estas buscando?</Text>
            </View>

            <PanCard title={"Pan de Banano"} description={"Pan de masa madre y banano con trozos de chocolate"} price={"$20.000"} image={require("../assets/pan-banano.png")} href={"/home-panaderia"} />

            <PanCard title={"Pan de Frutos Secos"} description={"Pan de masa madre y banano con trozos de chocolate"} price={"$18.000"} image={require("../assets/pan-frutos.png")} href={"/pan-frutos"} />

            <PanCard title={"Pan Integral"} description={"Pan de masa madre 100% harina integral y con trozos de almendras y nueces"} price={"$20.000"} image={require("../assets/pan-integral.png")} href={"/home-panaderia"}></PanCard>

            <PanCard title={"Focazzia"} description={"Pan clásico Italiano de alta hidratación y larga de fermentación"} price={"$18.000"} image={require("../assets/pan-focazzia.png")} href={"/home-panaderia"}></PanCard>

        </ScrollView>
    );
}