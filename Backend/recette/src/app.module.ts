import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CategorieModule } from './categorie/categorie.module';
import { IngrediensModule } from './ingrediens/ingrediens.module';
import { EtapeModule } from './etape/etape.module';
import { NotationModule } from './notation/notation.module';
import { FavoriteModule } from './favorite/favorite.module';
import { RecetteModule } from './recette/recette.module';
import { UserModule } from './user/user.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb+srv://feyemlionel:Feyem@blog.oxy0qqt.mongodb.net/recette?retryWrites=true&w=majority', {
      serverSelectionTimeoutMS: 5000, // Timeout après 5s
      connectTimeoutMS: 10000, // Timeout pour l'établissement de connexion
      // connectionName: 'music-school',    

      retryWrites: true,
    }),
    UserModule, RecetteModule, CategorieModule, IngrediensModule, EtapeModule, NotationModule, FavoriteModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
