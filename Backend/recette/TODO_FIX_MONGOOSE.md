# Fix Mongoose Schema Registration Issues

## Issues to Fix:
1. **user.module.ts**: Only imports schema, not User class. Should import both and use UserSchema.
2. **favorite.module.ts**: Uses `Favorite` instead of `FavoriteSchema` in MongooseModule.forFeature.
3. **etape.module.ts**: Only imports schema, not Etape class. Should import both and use EtapeSchema.

## Steps:
- [x] Fix user.module.ts - Import both User class and UserSchema, use UserSchema in MongooseModule.forFeature
- [x] Fix favorite.module.ts - Change from using `Favorite` to `FavoriteSchema` in MongooseModule.forFeature
- [x] Fix etape.module.ts - Import both Etape class and EtapeSchema, use EtapeSchema in MongooseModule.forFeature
- [ ] Test the application to ensure mongoose errors are resolved
