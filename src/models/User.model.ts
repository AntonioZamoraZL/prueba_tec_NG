import { Table, Column, Model, DataType,Default } from "sequelize-typescript";
import { EnumType } from "typescript";

@Table({
    tableName:'users'
})

class User extends Model{
    @Column({
        type:DataType.STRING,
        allowNull: false,
        unique: true,
    })
    name:string
    @Column({
        type:DataType.STRING,
        allowNull: false,
    })
    password:string
    @Column({
        type:DataType.ENUM("admin", "coordinator"),
        defaultValue: "coordinator",
    })
    role:EnumType
}
export default User