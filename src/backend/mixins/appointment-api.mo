import Map "mo:core/Map";
import AppointmentLib "../lib/appointment";
import Common "../types/common";
import Time "mo:core/Time";

mixin (appointments : Map.Map<Common.Id, AppointmentLib.Appointment>, apptState : { var nextApptId : Common.Id }) {

  public shared func createAppointment(
    name : Text,
    phone : Text,
    serviceType : Text,
    preferredDate : Text,
    preferredTime : Text,
  ) : async AppointmentLib.Appointment {
    AppointmentLib.createAppointment(appointments, apptState, name, phone, serviceType, preferredDate, preferredTime, Time.now());
  };

  public query func getAppointments() : async [AppointmentLib.Appointment] {
    AppointmentLib.getAppointments(appointments);
  };

  public shared func updateAppointmentStatus(id : Common.Id, status : Text) : async ?AppointmentLib.Appointment {
    AppointmentLib.updateAppointmentStatus(appointments, id, status);
  };
};
