import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import * as Users from "./model/user";

export const fetchUserAndProfile = query({
	handler: async (ctx) => {
		return await Users.getUserAndProfile(ctx);
	},
});

// Добавляем мутацию для сохранения имени артиста как имени пользователя (в профиле)
export const updateProfileName = mutation({
	args: { name: v.string() },
	handler: async (ctx, args) => {
		const { profile } = await Users.getUserAndProfileOrThrow(ctx);
		await ctx.db.patch(profile._id, { name: args.name });
		return { ok: true };
	},
});
