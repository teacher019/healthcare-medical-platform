export async function getHomepageContent() {
  const response = await fetch('/api/website/homepage/')

  if (!response.ok) {
    throw new Error('Homepage content load failed')
  }

  return await response.json()
}

export async function getFeatureCards() {
  const response = await fetch('/api/website/features/')

  if (!response.ok) {
    throw new Error('Feature cards load failed')
  }

  return await response.json()
}
export async function getNavigationMenus() {
  const response = await fetch('/api/website/navigation/')

  if (!response.ok) {
    throw new Error('Navigation menus load failed')
  }

  return await response.json()
}

export async function getFooterContent() {
  const response = await fetch('/api/website/footer/')

  if (!response.ok) {
    throw new Error('Footer content load failed')
  }

  return await response.json()
}

export async function getFooterLinks() {
  const response = await fetch('/api/website/footer-links/')

  if (!response.ok) {
    throw new Error('Footer links load failed')
  }

  return await response.json()
}

export async function getAboutPageContent() {
  const response = await fetch('/api/website/about/')

  if (!response.ok) {
    throw new Error('About page content load failed')
  }

  return await response.json()
}

export async function getAboutSections() {
  const response = await fetch('/api/website/about-sections/')

  if (!response.ok) {
    throw new Error('About sections load failed')
  }

  return await response.json()
}
export async function loginUser(username, password) {
  const response = await fetch('/api/auth/token/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  })

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.detail || 'Login failed. Check username and password.')
  }

  localStorage.setItem('access', data.access)
  localStorage.setItem('refresh', data.refresh)

  return data
}


let refreshPromise = null;

async function refreshAccessToken() {
  const refresh = localStorage.getItem("refresh");

  if (!refresh) return false;

  if (!refreshPromise) {
    refreshPromise = (async () => {
      try {
        const response = await fetch("/api/auth/token/refresh/", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ refresh }),
        });

        const data = await response.json();

        if (!response.ok || !data.access) {
          return false;
        }

        localStorage.setItem("access", data.access);
        return true;
      } catch (error) {
        return false;
      } finally {
        refreshPromise = null;
      }
    })();
  }

  return refreshPromise;
}

async function authenticatedFetch(url, options = {}) {
  const token = localStorage.getItem("access");

  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  if (response.status !== 401) {
    return response;
  }

  const refreshed = await refreshAccessToken();

  if (!refreshed) {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    window.location.href = "/login";
    throw new Error("Session expired. Please login again.");
  }

  const newToken = localStorage.getItem("access");

  return fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${newToken}`,
    },
  });
}


export async function getCurrentUser() {
  const response = await authenticatedFetch("/api/accounts/me/");

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not load user profile");
  }

  return data;
}

export async function getDoctorDashboard() {
  const response = await authenticatedFetch(
    "/api/appointments/doctor-dashboard/"
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not load doctor dashboard");
  }

  return data;
}

export async function getPatientAppointments() {
  const response = await authenticatedFetch(
    "/api/appointments/"
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || "Could not load patient appointments"
    );
  }

  return data;
}

export async function updateAppointmentStatus(appointmentId, action) {
  const response = await authenticatedFetch(
    `/api/appointments/${appointmentId}/${action}/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Could not update appointment status");
  }

  return data;
}
