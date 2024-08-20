import HomeComponent from "./HomeComponent.jsx";
import AboutComponent from "./AboutComponent.jsx";
import MenuComponent from "./MenuComponent.jsx";
import InformationComponent from "./InformationComponent.jsx";
import PhotosComponent from "./PhotosComponent.jsx";
import BannerComponent from "./BannerComponent.jsx";

function MainPage() {

    return (
        <>
            <BannerComponent></BannerComponent>
            <HomeComponent></HomeComponent>
            <AboutComponent></AboutComponent>
            <MenuComponent></MenuComponent>
            <PhotosComponent></PhotosComponent>
            <InformationComponent></InformationComponent>
        </>
    )
}

export default MainPage
