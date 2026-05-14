import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error) => {
      console.error('❌ API Error:', error);

      // Ignore No Content
      if (error.status === 204) {
        return throwError(() => error);
      }

      let message = '⚠️ Something went wrong!';

      switch (error.status) {
        // ================= NETWORK =================
        case 0:
          message = '🌐 Server not reachable';
          break;

        // ================= SUCCESS =================
        case 200:
          message = '✅ Request successful';
          break;

        case 201:
          message = '✅ Data created successfully';
          break;

        case 202:
          message = '✅ Request accepted';
          break;

        case 204:
          message = '✅ No content available';
          break;

        // ================= CLIENT ERRORS =================
        case 400:
          message = '⚠️ Bad request';
          break;

        case 401:
          message = '🔒 Unauthorized! Please login again';
          break;

        case 402:
          message = '💳 Payment required';
          break;

        case 403:
          message = '⛔ Access denied';
          break;

        case 404:
          message = '🔍 Resource not found';
          break;

        case 405:
          message = '🚫 Method not allowed';
          break;

        case 406:
          message = '⚠️ Not acceptable';
          break;

        case 408:
          message = '⏳ Request timeout';
          break;

        case 409:
          message = '⚠️ Conflict occurred';
          break;

        case 410:
          message = '❌ Resource deleted permanently';
          break;

        case 413:
          message = '📦 Payload too large';
          break;

        case 415:
          message = '📄 Unsupported media type';
          break;

        case 422:
          message = '⚠️ Validation failed';
          break;

        case 429:
          message = '🚦 Too many requests';
          break;

        // ================= SERVER ERRORS =================
        case 500:
          message = '🔥 Internal server error';
          break;

        case 501:
          message = '⚙️ Feature not implemented';
          break;

        case 502:
          message = '🌉 Bad gateway';
          break;

        case 503:
          message = '🛠️ Service unavailable';
          break;

        case 504:
          message = '⌛ Gateway timeout';
          break;

        // ================= DEFAULT =================
        default:
          message = `⚠️ Error ${error.status}: Unexpected error occurred`;
      }

      // SHOW ALERT
      alert(message);

      return throwError(() => error);
    }),
  );
};
