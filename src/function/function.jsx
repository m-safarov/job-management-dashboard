import axios from "axios";
import { api } from "../data/data";

const savedKey = localStorage.getItem("jobsWorkspace");
const workspaceKey = savedKey || crypto.randomUUID();
if (!savedKey) localStorage.setItem("jobsWorkspace", workspaceKey);

const client = axios.create({ headers: { "X-Workspace-Key": workspaceKey } });


export async function getUsers(page, limit) {
  try {
    const res = await client.get(api, { params: { page, limit } });
    return res.data;
  } catch (error) {
    return [];
  }
}
export async function searchUsers(text, page, limit) {
  try {
    const res = await client.get(api, { params: { search: text, page, limit } });
    return res.data;
  } catch (error) {
    return [];
  }
}
export async function selectUsers(category, level, page, limit) {
  try {
    const res = await client.get(api, {
      params: {
        category: category || undefined,
        level: level || undefined,
        page,
        limit,
      },
    });
    return res.data;
  } catch (error) {
    return [];
  }
}
export async function countUsers(text, category, level) {
  try {
    const res = await client.get(api, {
      params: {
        search: text || undefined,
        category: category || undefined,
        level: level || undefined,
        limit: 1,
      },
    });
    return Number(res.headers["x-total-count"]) || 0;
  } catch (error) {
    return 0;
  }
}
export async function addUser(newUser) {
  try {
    const res = await client.post(api, newUser);
    return res.data;
  } catch (error) {
    return null;
  }
}
export async function editUser(id, user) {
  try {
    const res = await client.put(api, user, { params: { id } });
    return res.data;
  } catch (error) {
    return null;
  }
}
export async function deleteUser(id) {
  try {
    const res = await client.delete(api, { params: { id } });
    return res.data;
  } catch (error) {
    return null;
  }
}
