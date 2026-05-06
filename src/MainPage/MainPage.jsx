import HomeComponent from "./HomeComponent.jsx";
import AboutComponent from "./AboutComponent.jsx";
import MenuComponent from "./MenuComponent.jsx";
import InformationComponent from "./InformationComponent.jsx";
import PhotosComponent from "./PhotosComponent.jsx";
import Banner from "./BannerComponent.jsx";

function MainPage() {
    return (
        <>
            <Banner />
            <HomeComponent />
            <AboutComponent />
            <MenuComponent />
            <PhotosComponent />
            <InformationComponent />
        </>
    );
}

export default MainPage
