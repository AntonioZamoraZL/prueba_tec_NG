import { Table, Column, Model, DataType } from "sequelize-typescript"

@Table({
    tableName: 'users'
})
class User extends Model<User> {
    @Column({
        type: DataType.STRING,
        allowNull: false,
        unique: true,
    })
    name!: string

    @Column({
        type: DataType.STRING,
        allowNull: false,
    })
    password!: string

    @Column({
        type: DataType.ENUM("admin", "coordinator"),
        allowNull: false,
        defaultValue: "coordinator",
    })
    role!: string
}

export default User