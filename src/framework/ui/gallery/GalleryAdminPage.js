import {useLocation} from "react-router";
import {lazy, Suspense, useEffect, useState} from "react";
import {useSiteContext} from "../content/Site";
import {Resource, Permission} from "../../auth/Permissions";
import {useAuth} from "../../auth/AuthProvider";
import RestrictedContent from "../../auth/RestrictedContent";
import {usePageContext} from "../content/Page";

const GalleryPanel = lazy(() => import("./GalleryPanel"));
const GalleryList = lazy(() => import("./GalleryList"));

export default function GalleryAdminPage() {

  const location = useLocation();
  const {siteData} = useSiteContext();
  const {hasPermission} = useAuth();
  const {pageData, setPageData} = usePageContext();

  const [galleryId, setGalleryId] = useState(0);
  const canView = hasPermission(Resource.GALLERY, Permission.ADD);

  useEffect(() => {
    // manage page title on admin pages
    if (location.pathname === pageData.PageRoute) {
      const params = new URLSearchParams(location.search)
      if (params.has('galleryId')) {
        requestAnimationFrame(() => {
          // need to defer page update
          setPageData((prevValue) => {
            return {...prevValue, PageTitle: `Manage Photo Gallery`}
          });
        });
        setGalleryId(parseInt(params.get('galleryId')));
      } else {
        requestAnimationFrame(() => {
          // need to defer page update
          setPageData((prevValue) => {
            return {...prevValue, PageTitle: `Manage Photo Galleries`}
          });
        });
        setGalleryId(0);
      }
    }
  }, [location, setGalleryId, setPageData]);

  return <>{canView ? <div className={'PageSection Editor H100'}>
      {galleryId ?
        <Suspense><GalleryPanel galleryId={galleryId}/></Suspense>
        :
        <Suspense><GalleryList siteId={siteData?.SiteID}/></Suspense>
      }
    </div>
    :
    <RestrictedContent/>
  }</>;
}