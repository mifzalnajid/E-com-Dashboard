import React from 'react';
import { useNavigate } from "react-router-dom";

const AddProduct = () => {
    const navigate = useNavigate();
    const [name, setName] = React.useState('');
    const [price, setPrice] = React.useState('');
    const [category, setCategory] = React.useState('');
    const [company, setCompany] = React.useState('');
    const [error, setError] = React.useState(false);

    const addProduct = async () => {
        if (!name || !price || !category || !company) {
            setError(true);
            return false;
        }

        const userId = JSON.parse(localStorage.getItem('user'))._id;
        await fetch("http://localhost:5000/add-product", {
            method: 'POST',
            body: JSON.stringify({ name, price, category, company, userId }),
            headers: {
                "Content-Type": "application/json",
                authorization: `Bearer ${JSON.parse(localStorage.getItem('token'))}`
            }
        });
        navigate("/");
    };

    return (
        <div className="container mt-4">
            <h2 className="text-center mb-4">Add Product</h2>
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card p-4 shadow-sm">
                        <div className="mb-3">
                            <input type="text" className="form-control" placeholder="Enter Product Name"
                                value={name} onChange={(e) => setName(e.target.value)} />
                            {error && !name && <small className="text-danger">Enter a valid name</small>}
                        </div>

                        <div className="mb-3">
                            <input type="text" className="form-control" placeholder="Enter Price"
                                value={price} onChange={(e) => setPrice(e.target.value)} />
                            {error && !price && <small className="text-danger">Enter a valid price</small>}
                        </div>

                        <div className="mb-3">
                            <input type="text" className="form-control" placeholder="Enter Category"
                                value={category} onChange={(e) => setCategory(e.target.value)} />
                            {error && !category && <small className="text-danger">Enter a valid category</small>}
                        </div>

                        <div className="mb-3">
                            <input type="text" className="form-control" placeholder="Enter Company"
                                value={company} onChange={(e) => setCompany(e.target.value)} />
                            {error && !company && <small className="text-danger">Enter a valid company</small>}
                        </div>

                        <button onClick={addProduct} className="btn btn-primary w-100">Add Product</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AddProduct;
