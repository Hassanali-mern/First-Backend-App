import express from 'express';
import morgan from 'morgan';

const userRouter = express.Router();

let users = [
    { id: 1, name: 'Alice Johnson', email: 'alice.johnson@example.com', age: 28, isActive: true, createdAt: '2024-01-15T09:12:00Z' },
    { id: 2, name: 'Bob Smith', email: 'bob.smith@example.com', age: 34, isActive: false, createdAt: '2023-11-02T14:25:00Z' },
    { id: 3, name: 'Carla Gomez', email: 'carla.gomez@example.com', age: 22, isActive: true, createdAt: '2025-03-20T07:30:00Z' },
    { id: 4, name: 'Daniel Lee', email: 'daniel.lee@example.com', age: 41, isActive: true, createdAt: '2022-08-10T18:45:00Z' },
    { id: 5, name: 'Eve Martinez', email: 'eve.martinez@example.com', age: 30, isActive: false, createdAt: '2024-06-05T11:05:00Z' },
    { id: 6, name: 'Frank Zhao', email: 'frank.zhao@example.com', age: 27, isActive: true, createdAt: '2025-01-01T00:00:00Z' },
    { id: 7, name: 'Grace Patel', email: 'grace.patel@example.com', age: 36, isActive: true, createdAt: '2023-05-18T09:00:00Z' },
    { id: 8, name: 'Hector Ruiz', email: 'hector.ruiz@example.com', age: 29, isActive: false, createdAt: '2022-12-31T23:59:00Z' },
    { id: 9, name: 'Ivy Nguyen', email: 'ivy.nguyen@example.com', age: 24, isActive: true, createdAt: '2024-10-10T10:10:00Z' },
    { id: 10, name: 'John O\'Connor', email: 'john.oconnor@example.com', age: 45, isActive: false, createdAt: '2021-04-22T16:20:00Z' }
];


let findUserMiddleware = (req, res, next) => {
    let userId = req.params.id;
    let user = users.find(u => u.id == userId);
    if (!user) {
        res.status(404).send({
            message: 'User not found',
            data: null,
            status: 404
        });
    }
    next()
}

userRouter.get('/', (req, res) => {
    setTimeout(() => {
        res.status(200).send({
            message: 'users successfully get',
            data: users,
            status: 200
        });
    }, 2000);
});

userRouter.get('/:id', findUserMiddleware, (req, res) => {
    let { id } = req.params
    res.status(200).send({
        message: 'users fetched successfully.',
        data: users.find(u => u.id == id),
        status: 200
    });
});


userRouter.post('/', (req, res) => {
    let user = req.body;
    users.push(user);
    res.status(200).send({
        message: 'users successfully deleted',
        data: users,
        status: 200
    });
});


userRouter.delete('/:id', findUserMiddleware, (req, res) => {
    let userId = req.params.id;
    users = [...users.filter(user => user.id != userId)];
    res.status().send({
        message: 'user deleted successfully',
        data: users,
        status: 200
    });
});


userRouter.get('/profile', (req, res) => {
    res.status(200).send('User profile page');
});

userRouter.put('/:id', (req, res) => {
    let { id } = req.params;
    let updatedUser = req.body;
    let findUser = users.find(u => u.id == id)
    if (!findUser) {
        res.status().send({
            message: 'user with this id is already exist ',
            data: null,
            status: 400
        });
    }

    users = [...users.filter(u => u.id != id), updatedUser]

    res.status().send({
        message: 'users updated successfully',
        data: users,
        status: 200
    });

})

export default userRouter;  