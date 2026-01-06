const User = require("../models/User");
const Book = require("../models/Book");
const Rental = require("../models/Rental");

// PROFILE
exports.getProfile = async (req,res)=>{
  const user = await User.findById(req.user.id).populate("likedBooks");
  const rentals = await Rental.find({userId:req.user.id, returned:false}).populate("bookId");
  res.json({user, rentals});
};

// UPDATE PROFILE
exports.updateProfile = async(req,res)=>{
  const updated = await User.findByIdAndUpdate(req.user.id, req.body, {new:true});
  res.json(updated);
};

// LIKE / UNLIKE
exports.toggleLike = async(req,res)=>{
  const book = await Book.findById(req.params.bookId);
  const user = await User.findById(req.user.id);

  const liked = book.likes.includes(req.user.id);

  if(liked){
    book.likes.pull(req.user.id);
    user.likedBooks.pull(book._id);
  } else {
    book.likes.push(req.user.id);
    user.likedBooks.push(book._id);
  }

  await book.save();
  await user.save();
  res.json({ liked: !liked });
};

// RENT / RETURN
exports.toggleRent = async(req,res)=>{
  const book = await Book.findById(req.params.bookId);
  let rental = await Rental.findOne({userId:req.user.id, bookId:book._id, returned:false});

  if(rental){
    rental.returned = true;
    await rental.save();
    book.stock++;
    await book.save();
    return res.json({ rented:false });
  }

  if(book.stock<=0) return res.status(400).json({message:"Out of stock"});

  await Rental.create({userId:req.user.id, bookId:book._id});
  book.stock--;
  await book.save();
  res.json({ rented:true });
};
