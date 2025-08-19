import { Entity } from '../../../shared/domain/entities/Entity';
import { UserType } from '../../../shared/domain/enums/UserType';

export class AuthEntity extends Entity {
    id: number;
    firstName: string;
    lastName: string;
    fullName: string;
    email: string;
    avatar: string | null;
    token: string;
    userType: UserType;
    roles: string;
    permissions: any | null;
    isBlock: boolean | null;
    surgeonSelected: any;
    is_staff_anesthetist: boolean;

    constructor(
        id: number,
        firstName: string,
        lastName: string,
        email: string,
        avatar: string | null,
        token: string,
        userType: UserType,
        roles: string,
        permissions: any | null,
        isBlock: boolean | null,
        surgeonSelected: any,
        is_staff_anesthetist: boolean
    ) {
        super();
        this.id = id;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.avatar = avatar;
        this.token = token;
        this.userType = userType;
        this.roles = roles;
        this.permissions = permissions;
        this.fullName = `${this.firstName} ${this.lastName}`.trim();
        this.isBlock = isBlock;
        this.surgeonSelected = surgeonSelected;
        this.is_staff_anesthetist = is_staff_anesthetist;
    }

    // fullName() {
    //     return `${this.firstName} ${this.lastName}`;
    // }
}
