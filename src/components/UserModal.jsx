export default function UserModal({ user, close }) {
    if (!user) return null;

    return (
        <div className="modal show d-block">
            <div className="modal-dialog">
                <div className="modal-content">

                    <div className="modal-header">
                        <h5>{user.name}</h5>
                        <button className="btn-close" onClick={close}></button>
                    </div>

                    <div className="modal-body">
                        <p><b>Email:</b> {user.email}</p>
                        <p><b>Phone:</b> {user.phone}</p>
                        <p><b>Website:</b> {user.website}</p>

                        <p><b>Address:</b></p>
                        <p>
                            {user.address.street}, {user.address.city}
                            {user.address.zipcode}
                        </p>
                    </div>

                </div>
            </div>
        </div>
    );
}