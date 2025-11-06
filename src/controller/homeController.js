import CRUDService from '../services/CRUDService' //import service

//hàm getHomePage
let getHomePage = async (req, res) => {
    try {
        let data = await CRUDService.getAllUser();
        console.log('.......................');
        console.log(data);
        console.log('.......................');
        return res.render('homepage.ejs', {
            data: JSON.stringify(data) //trả dữ liệu data về view
        });
    } catch (e) {
        console.log(e);
    }
}

//hàm getAbout
let getAboutPage = (req, res) => {
    return res.render('test/about.ejs');
}

// Hàm render view CRUD
let getCRUD = (req, res) => {
    return res.render('crud.ejs');
};

// Hàm findAll CRUD
let getFindAllCrud = async (req, res) => {
    try {
        let data = await CRUDService.getAllUser();
        
        // console.log('---------------------------');
        // console.log(data);
        // console.log('---------------------------');
        
        // return res.send('Find All crud to server');
        return res.render('users/findAllUser.ejs', {
            datalist: data // gọi view và truyền dữ liệu ra view
        });
    } catch (e) {
        console.log(e);
        return res.send('Error retrieving all users.');
    }
};

// Hàm POST CRUD
let postCRUD = async (req, res) => { // dùng async để xử lý bất đồng bộ
    try {
        let message = await CRUDService.createNewUser(req.body); //gọi service
        // console.log(req.body); // lấy thông tin body của http request
        console.log(message);
        return res.send('Post crud to server');
    } catch (e) {
        console.log(e);
        return res.send('Error processing POST request.');
    }
};

// hàm lấy dữ liệu để edit
let getEditCRUD = async (req, res) => {
    let userId = req.query.id;
    if (userId) { //check id
        try {
            let userData = await CRUDService.getUserInfoById(userId);
            
            // console.log('---------------------------');
            // console.log(userData);
            // console.log('---------------------------');
            
            return res.render('users/editUser.ejs', {
                data: userData
            });
        } catch (e) {
            console.log(e);
            return res.send('Error retrieving user data for edit.');
        }
    } else {
        return res.send('không lấy được id');
    }
};

let putCRUD = async (req, res) => {
    let data = req.body;
    try {
        let dataList = await CRUDService.updateUser(data); // update rồi hiển thị lại danh sách user
        // let data1 = await CRUDService.getAllUser(); // hiển thị danh sách user
        
        // Trả về view findAllUser sau khi update thành công (theo logic trong ảnh)
        return res.render('users/findAllUser.ejs', {
            datalist: dataList
        });
        
        // Hoặc chỉ gửi thông báo thành công (như dòng cuối trong ảnh)
        // return res.send('update thành công');
    } catch (e) {
        console.log(e);
        return res.send('Error updating user.');
    }
};

let deleteCRUD = async (req, res) => {
    let id = req.query.id; // vì trên view ?id=1
    if (id) {
        try {
            await CRUDService.deleteUserById(id);
            return res.send('Deleted!!!!!!!!!!!!!!');
        } catch (e) {
            console.log(e);
            return res.send('Error deleting user.');
        }
    } else {
        return res.send('Not find user');
    }
};


// export ra object
module.exports = {
    getHomePage: getHomePage,
    getAboutPage: getAboutPage,
    getCRUD: getCRUD,
    postCRUD: postCRUD,
    getFindAllCrud: getFindAllCrud,
    getEditCRUD: getEditCRUD,
    putCRUD: putCRUD,
    deleteCRUD: deleteCRUD
};