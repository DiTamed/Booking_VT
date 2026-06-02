import { callApi, callExternalApi } from "../Api/callApi";
import * as _ from "lodash";
import constant from "../shared/constant";

// Api call blog
const getBlogById = async (blogId, page = 1, limit = 10) => {
  let endpoint = `/haravan/blogs/${blogId}/articles?site=all&limit=${limit}&page=${page}`;
  const method = "GET";
  return await callApi(endpoint, method);
};

const getArticleById = async (blogId, articleId, site) => {
  let endpoint = `/haravan/blogs/${blogId}/articles/${articleId}?site=${site}`;
  const method = "GET";
  return callApi(endpoint, method);
};
//Api Booking
const getBranches = async (clinicType) => {
  let endpoint = `/bookings/meta/branches?clinic_type=${clinicType}`;
  const method = "GET";
  return callApi(endpoint, method);
};
const getSpecialties = async () => {
  let enpoint = `/bookings/meta/specialties`;
  const method = "GET";
  return callApi(enpoint, method);
};
const getAvailableSlots = async (clinicId, bookingDate) => {
  let enpoint = `/bookings/available-slots?clinic_id=${clinicId}&booking_date=${bookingDate}`;
  const method = "GET";
  return callApi(enpoint, method);
};
const submitBooking = async (body) => {
  let endpoint = `/bookings`;
  const method = "POST";
  return callApi(endpoint, method, body);
};
const lookupBookings = async (phone) => {
  let endpoint = `/bookings/lookup?phone=${phone}`;
  const method = "GET";
  return callApi(endpoint, method);
};

//User zalo
const authUser = async (body) => {
  let endpoint = `/users/auth`;
  const method = "POST";
  return callApi(endpoint, method, body);
};
const updateUser = async (id, body) => {
  let endpoint = `/users/${id}`;
  const method = "PATCH";
  return callApi(endpoint, method, body);
};
export {
  getBlogById,
  getArticleById,
  getBranches,
  getSpecialties,
  getAvailableSlots,
  submitBooking,
  lookupBookings,
  authUser,
  updateUser,
};
