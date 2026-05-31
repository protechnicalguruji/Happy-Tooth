import GalleryLib "../lib/gallery";

mixin () {

  public query func getGalleryItems() : async [GalleryLib.GalleryItem] {
    GalleryLib.getGalleryItems();
  };
};
