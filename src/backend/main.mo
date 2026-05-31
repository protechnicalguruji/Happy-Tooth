import Map "mo:core/Map";
import BlogMixin "mixins/blog-api";
import AppointmentMixin "mixins/appointment-api";
import GalleryMixin "mixins/gallery-api";
import BlogLib "lib/blog";
import AppointmentLib "lib/appointment";
import Common "types/common";

actor {
  let posts = Map.empty<Common.Id, BlogLib.BlogPost>();
  let blogState = { var nextPostId : Common.Id = 0 };

  let appointments = Map.empty<Common.Id, AppointmentLib.Appointment>();
  let apptState = { var nextApptId : Common.Id = 0 };

  include BlogMixin(posts, blogState);
  include AppointmentMixin(appointments, apptState);
  include GalleryMixin();
};
