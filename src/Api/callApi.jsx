import axios from "axios";
import { CONSTANT } from "../shared/constant";
import * as _ from "lodash";

const callApi = async function (
  endpoint,
  method = "GET",
  body = null,
  version = "",
  token,
) {
  let API_URL = CONSTANT.baseUrl + (version ? version : CONSTANT.apiVersion);
  if (endpoint.charAt(0) !== "/") {
    endpoint = endpoint.substring(1);
  }
  let headers = {
    "Content-Type": "application/json;charset=UTF-8",
    "Access-Control-Allow-Origin": "*",
    "Accept-Language": "*",
  };
  const callApiData = async () => {
    switch (method) {
      case "POST":
        const postPromise = await axios.post(`${API_URL}${endpoint}`, body, {
          headers: headers,
        });
        return postPromise;
        break;
      default:
        const getPromise = await axios.get(`${API_URL}${endpoint}`, {
          headers: headers,
        });
        return getPromise;
    }
  };
  let rsp = callApiData().then((response) => response.data);
  return rsp;
};

const callExternalApi = async function (
  endpoint,
  method = "GET",
  body = null,
  headers,
) {
  const callApiData = async () => {
    switch (method) {
      case "POST":
        const postPromise = await axios.post(`${endpoint}`, body, {
          headers: headers,
        });
        return postPromise;
        break;
      default:
        if (_.isEmpty(body)) {
          let parameters = "";
          _.forOwn(body, function (value, key) {
            parameters += `${key}=${value}&`;
          });
          if (endpoint.indexOf("?") > -1) {
            endpoint += parameters;
          } else {
            endpoint += "?" + parameters.substring(1);
          }
        }
        const promise = await axios.get(`${endpoint}`, {
          headers: headers,
        });
        return promise;
    }
  };
  let rsp = callApiData().then((response) => response.data);
  return rsp;
};
export { callApi, callExternalApi };
