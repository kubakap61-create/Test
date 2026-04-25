const home = async (req, res) => {
    res.render("index", {
        title: "Home",
    })
}

const food = async (req, res) => {
    res.render("food", {
        title: "FB Lunch Schedule",
    })
}

const gullfoss = async (req, res) => {
    res.render("gullfoss", {
        title: "Gullfoss",
    })
}


module.exports = {
    home,
    food,
    gullfoss
}