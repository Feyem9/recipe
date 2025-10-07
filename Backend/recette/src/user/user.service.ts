import { Injectable, UnauthorizedException, NotFoundException, ConflictException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { User } from '../interface/user.interface';
import { UserDto } from '../dto/userDto';

@Injectable()
export class UserService {
    constructor(
        @InjectModel('User') private readonly userModel: Model<User>,
    ) { }

    // Signup logic
    async signup(userDto: UserDto): Promise<User> {
        const existingUser = await this.userModel.findOne({ email: userDto.email });
        if (existingUser) {
            throw new ConflictException('Email already exists');
        }
        const hashedPassword = await bcrypt.hash(userDto.password, 10);
        const createdUser = new this.userModel({
            ...userDto,
            password: hashedPassword,
        });
        return createdUser.save();
    }

    // Signin logic
    async signin(email: string, password: string): Promise<User> {
        const user = await this.userModel.findOne({ email });
        if (!user) {
            throw new UnauthorizedException('Invalid credentials');
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new UnauthorizedException('Invalid credentials');
        }
        return user;
    }

    // Profile logic
    async profile(userId: string): Promise<User> {
        // Étape 1 : Validez si l'ID est un ObjectId Mongoose valide
        if (!isValidObjectId(userId)) {
            throw new BadRequestException('ID utilisateur invalide');
        }

        // Étape 2 : Cherchez l'utilisateur dans la base de données
        const user = await this.userModel.findById(userId).exec();

        // Étape 3 : Gérez le cas où l'utilisateur n'est pas trouvé
        if (!user) {
            throw new NotFoundException('Utilisateur non trouvé');
        }

        return user;
    }

    // Update profile logic
    async updateProfile(userId: string, userDto: UserDto): Promise<User> {
        // Étape 1 : Validez si l'ID est un ObjectId Mongoose valide
        if (!isValidObjectId(userId)) {
            throw new BadRequestException('ID utilisateur invalide');
        }

        // Étape 2 : Cherchez l'utilisateur existant
        const existingUser = await this.userModel.findById(userId).exec();
        if (!existingUser) {
            throw new NotFoundException('Utilisateur non trouvé');
        }

        // Étape 3 : Vérifiez si l'email est déjà utilisé par un autre utilisateur
        if (userDto.email && userDto.email !== existingUser.email) {
            const emailExists = await this.userModel.findOne({ email: userDto.email });
            if (emailExists) {
                throw new ConflictException('Email déjà utilisé');
            }
        }

        // Étape 4 : Préparez les données de mise à jour
        const updateData = { ...userDto };

        // Étape 5 : Si le mot de passe est fourni, le hasher
        if (userDto.password) {
            updateData.password = await bcrypt.hash(userDto.password, 10);
        } else {
            // Supprimez le mot de passe des données de mise à jour s'il n'est pas fourni
            delete updateData.password;
        }

        // Étape 6 : Mettez à jour l'utilisateur
        const updatedUser = await this.userModel.findByIdAndUpdate(userId, updateData, { new: true }).exec();

        // Étape 7 : Gérez le cas où la mise à jour échoue
        if (!updatedUser) {
            throw new BadRequestException('Échec de la mise à jour du profil');
        }

        return updatedUser;
    }
}
