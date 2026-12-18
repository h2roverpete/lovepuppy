import NavBar from "framework/ui/content/NavBar";
import PageContent from "framework/ui/content/PageContent";
import PageTitle from "framework/ui/content/PageTitle";
import PageSections from "framework/ui/content/PageSections";
import PageSwiper from "framework/ui/content/PageSwiper";
import Breadcrumbs from "framework/ui/content/Breadcrumbs";
import PageNavigation from "framework/ui/content/PageNavigation";

const Logo = () => <img src={''}/>
/**
 * Component for site-specific page contents.
 * Customize as needed with all the page elements.
 *
 * @returns {JSX.Element}
 * @constructor
 */
export default function MyPage() {
  return (<>
    <NavBar icon={<Logo/>} expand={'md'} showLogin={false}/>
    <PageSwiper>
      <PageContent>
        <Breadcrumbs/>
        <PageTitle/>
        <PageSections/>
      </PageContent>
    </PageSwiper>
    <PageNavigation/>
    <div className={'BottomBar'}/>
  </>)
}