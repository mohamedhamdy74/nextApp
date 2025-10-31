import { describe, it, expect, beforeEach, vi } from "vitest";
import * as controller from "../lib/controllers/userController";

describe("userController", () => {
  beforeEach(() => {
    // replace connectMongoose with noop
    controller.__internal.connectMongoose = vi.fn().mockResolvedValue(null);
  });

  it("listUsers returns array", async () => {
    const mockLean = vi.fn().mockResolvedValue([{ _id: "1", name: "Alice" }]);
    const mockSort = vi.fn(() => ({ lean: mockLean }));
    const mockFind = vi.fn(() => ({ sort: mockSort }));
    controller.__internal.User = { find: mockFind };

    const res = await controller.listUsers();
    expect(res).toEqual([{ _id: "1", name: "Alice" }]);
    expect(mockFind).toHaveBeenCalled();
  });

  it("createUser throws 400 when fields missing", async () => {
    controller.__internal.User = { findOne: vi.fn() };
    await expect(controller.createUser({})).rejects.toMatchObject({ status: 400 });
  });

  it("createUser throws 409 when email exists", async () => {
    controller.__internal.User = {
      findOne: vi.fn().mockResolvedValue({ _id: "u1" }),
    };
    await expect(controller.createUser({ name: "A", email: "a@x.com" })).rejects.toMatchObject({ status: 409 });
  });

  it("createUser returns created user", async () => {
    controller.__internal.User = {
      findOne: vi.fn().mockResolvedValue(null),
      create: vi.fn().mockResolvedValue({ _id: "u2", name: "B", email: "b@x.com" }),
    };
    const res = await controller.createUser({ name: "B", email: "b@x.com" });
    expect(res).toEqual({ _id: "u2", name: "B", email: "b@x.com" });
  });

  it("getUser throws 404 when not found", async () => {
    controller.__internal.User = { findById: vi.fn(() => ({ lean: vi.fn().mockResolvedValue(null) })) };
    await expect(controller.getUser("nope")).rejects.toMatchObject({ status: 404 });
  });

  it("updateUser throws 400 for missing fields", async () => {
    controller.__internal.User = { findByIdAndUpdate: vi.fn() };
    await expect(controller.updateUser("id", { name: "", email: "" })).rejects.toMatchObject({ status: 400 });
  });

  it("updateUser throws 404 when user missing", async () => {
    controller.__internal.User = { findByIdAndUpdate: vi.fn().mockResolvedValue(null) };
    await expect(controller.updateUser("id", { name: "A", email: "a@x.com" })).rejects.toMatchObject({ status: 404 });
  });

  it("deleteUser returns success or throws 404", async () => {
    controller.__internal.User = { findByIdAndDelete: vi.fn().mockResolvedValue(null) };
    await expect(controller.deleteUser("id1")).rejects.toMatchObject({ status: 404 });

    controller.__internal.User = { findByIdAndDelete: vi.fn().mockResolvedValue({ _id: "id2" }) };
    const res = await controller.deleteUser("id2");
    expect(res).toEqual({ success: true });
  });
});