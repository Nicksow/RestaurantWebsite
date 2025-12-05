import HomeComponent from "./HomeComponent.jsx";
import AboutComponent from "./AboutComponent.jsx";
import MenuComponent from "./MenuComponent.jsx";
import InformationComponent from "./InformationComponent.jsx";
import PhotosComponent from "./PhotosComponent.jsx";
import PopupComponent from "./PopupComponent.jsx";

function MainPage() {

    return (
        <>
            <HomeComponent></HomeComponent>
            <AboutComponent></AboutComponent>
            <MenuComponent></MenuComponent>
            <PhotosComponent></PhotosComponent>
            <InformationComponent></InformationComponent>
            <PopupComponent></PopupComponent>
        </>
    )
}

export default MainPage
