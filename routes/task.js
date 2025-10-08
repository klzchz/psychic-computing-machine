var express = require('express');
var router = express.Router();
var tasks = require('../data');

let version = 'v1';

//    `POST /api/v1/tasks`\
//     Create a new task.\
//     Request body: `{ "title": string, "description": string (optional) }`\
//     Response: The created task object with a unique `id`, `title`, `description`, and `completed` (default false).
//    `GET /api/v1/tasks`\
//     Retrieve a list of all tasks.
//    `GET /api/v1/tasks/:id`\
//     Retrieve a single task by its `id`.
//    `PUT /api/v1/tasks/:id`\
//     Update a task's `title`, `description`, or `completed` status.
//    `DELETE /api/v1/tasks/:id`\
//     Delete a task by its `id`.

/* Create a new task */
router.post(version + '/tasks', function (req, res, next) {
    // using TS I was going to Omit the ID because is generationg in our file data.js
    let data = {

        title: req.data.title,
        title: req.data.description,
    }

    if (!data) return "Data do not exist";

    let success = tasks.push(data);

    if (success) {
        return "201" + data;
    } else {
        return Error("Error")
    }




});

router.get(version + '/tasks', function (req, res, next) {
    if (tasks) {
        return tasks
    }
    return [];
});

router.get(version + '/tasks/:id', function (req, res, next) {
    let id = req.data.id;

    if (!id) return "Id is Empty";

    if (id in tasks) {
        let task = tasks.map(id => tasks.id == id);
        if (!task) {
            return "task Wasn't found";
        } else {
            return task;
        }

    }


});


router.put(version + '/tasks/:id', function (req, res, next) {
    let id = req.data.id;

    if (!id) return "Id is Empty";

    if (id in tasks) {
        let task = tasks.map(id => tasks.id == id);
        if (!task) {
            return "task do not exist top update"
        } else {
            
            task.title = req.data.title;
            task.description = req.data.description;
            return task
           
        }

    }

})


router.delete(version + '/tasks', function (req, res, next) {
    let id = req.data.id;

    if (!id) return "Id is Empty";

    if (id in tasks) {
        let task = tasks.map(id => tasks.id == id);
        if (!task) {
            return "task Wasn't found";
        } else {
            task.id = null
            task.title = null;
            task.description = null;
            return "Ereased"
        }

    }
})

module.exports = router;
