import {useLocation} from "react-router";
import {lazy, Suspense, useEffect, useState} from "react";
import {useSiteContext} from "../content/Site";
import {Resource, Permission} from "../../auth/Permissions";
import {useAuth} from "../../auth/AuthProvider";
import RestrictedContent from "../../auth/RestrictedContent";
import {usePageContext} from "../content/Page";
import '../editor/Editor.css'

const GuestBookAdminPanel = lazy(() => import("./GuestBookAdminPanel"));
const GuestBookList = lazy(() => import("./GuestBookList"));

export default function GuestBookAdminPage() {

  const location = useLocation();
  const {siteData} = useSiteContext();
  const {pageData, setPageData} = usePageContext();
  const {hasPermission} = useAuth();
  const [guestBookId, setGuestBookId] = useState(0);

  const canView = hasPermission(Resource.GUESTBOOK, Permission.ADMIN);

  useEffect(() => {
    // manage page title on admin pages
    if (location.pathname === pageData.PageRoute) {
      const params = new URLSearchParams(location.search)
      if (params.has('guestBookId')) {
        requestAnimationFrame(() => {
          // need to defer page update
          setPageData((prevValue) => {
            return {...prevValue, PageTitle: `Manage Guest Book`}
          });
        });
        setGuestBookId(parseInt(params.get('guestBookId')));
      } else {
        requestAnimationFrame(() => {
          // need to defer page update
          setPageData((prevValue) => {
            return {...prevValue, PageTitle: `Manage Guest Books`}
          });
        });
        setGuestBookId(0);
      }
    }
  }, [location, setGuestBookId, setPageData]);

  return <>{canView ?
    <div className={'PageSection Editor GuestBookAdmin H100'}>
      {guestBookId ?
        <Suspense><GuestBookAdminPanel guestBookId={guestBookId}/></Suspense>
        :
        <Suspense><GuestBookList siteId={siteData?.SiteID}/></Suspense>
      }
    </div>
    :
    <RestrictedContent/>
  }</>;
}